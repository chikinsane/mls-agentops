import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import { useNavigate } from 'react-router-dom';
import { Bot, Activity } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { AGENTS } from '@/data/agents';
import { domainColor } from '@/lib/cn';
import type { Agent } from '@/types';

interface Node extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  domain: Agent['domain'];
  level: Agent['level'];
  status: Agent['status'];
  parent?: string;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: string | Node;
  target: string | Node;
}

export function AgentTopology() {
  const svgRef = useRef<SVGSVGElement>(null);
  const navigate = useNavigate();
  const [hovered, setHovered] = useState<Agent | null>(null);

  const { nodes, links } = useMemo(() => {
    const nodes: Node[] = AGENTS.map((a) => ({
      id: a.id, name: a.name, domain: a.domain, level: a.level, status: a.status, parent: a.parentAgentId,
    }));
    const links: Link[] = AGENTS
      .filter((a) => a.parentAgentId)
      .map((a) => ({ source: a.parentAgentId!, target: a.id }));
    return { nodes, links };
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;
    const width = svgRef.current.clientWidth;
    const height = 600;

    const svg = d3.select(svgRef.current)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('preserveAspectRatio', 'xMidYMid meet');

    svg.selectAll('*').remove();

    const g = svg.append('g');

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.4, 4])
      .on('zoom', (event) => g.attr('transform', event.transform));
    svg.call(zoom);

    const sim = d3.forceSimulation<Node>(nodes)
      .force('link', d3.forceLink<Node, Link>(links).id((d) => d.id).distance(48).strength(0.4))
      .force('charge', d3.forceManyBody().strength(-180))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide().radius(22))
      .force('domain', d3.forceX<Node>((d) => {
        const idx = ['content', 'vendor', 'admin', 'mis', 'analytics', 'platform'].indexOf(d.domain);
        return (width / 7) * (idx + 1);
      }).strength(0.18));

    const link = g.append('g')
      .attr('stroke', 'rgba(255,255,255,0.1)')
      .attr('stroke-width', 1)
      .selectAll('line')
      .data(links)
      .join('line');

    const node = g.append('g')
      .selectAll<SVGGElement, Node>('g')
      .data(nodes)
      .join('g')
      .attr('cursor', 'pointer')
      .call(
        d3.drag<SVGGElement, Node>()
          .on('start', (event, d) => { if (!event.active) sim.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
          .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y; })
          .on('end', (event, d) => { if (!event.active) sim.alphaTarget(0); d.fx = null; d.fy = null; })
      );

    node.append('circle')
      .attr('r', (d) => d.level === 'orchestrator' ? 11 : d.level === 'specialist' ? 8 : 6)
      .attr('fill', (d) => domainColor(d.domain))
      .attr('fill-opacity', 0.85)
      .attr('stroke', (d) => d.status === 'running' ? '#fff' : 'transparent')
      .attr('stroke-width', 1.4);

    node.filter((d) => d.status === 'running').append('circle')
      .attr('r', (d) => d.level === 'orchestrator' ? 11 : 8)
      .attr('fill', 'none')
      .attr('stroke', (d) => domainColor(d.domain))
      .attr('stroke-width', 1.5)
      .attr('class', 'pulse-ring');

    node.append('text')
      .text((d) => d.level === 'orchestrator' ? d.name : '')
      .attr('font-size', 9)
      .attr('font-family', 'DM Sans, system-ui')
      .attr('fill', 'var(--text-secondary)')
      .attr('text-anchor', 'middle')
      .attr('dy', 22);

    node
      .on('mouseenter', (_, d) => {
        const a = AGENTS.find((x) => x.id === d.id);
        if (a) setHovered(a);
      })
      .on('mouseleave', () => setHovered(null))
      .on('click', (_, d) => navigate(`/library/${d.id}`));

    sim.on('tick', () => {
      link
        .attr('x1', (d) => (d.source as Node).x!)
        .attr('y1', (d) => (d.source as Node).y!)
        .attr('x2', (d) => (d.target as Node).x!)
        .attr('y2', (d) => (d.target as Node).y!);

      node.attr('transform', (d) => `translate(${d.x},${d.y})`);
    });

    return () => { sim.stop(); };
  }, [nodes, links, navigate]);

  const stats = {
    running: AGENTS.filter((a) => a.status === 'running').length,
    waiting: AGENTS.filter((a) => a.status === 'waiting_hitl').length,
    idle: AGENTS.filter((a) => a.status === 'idle').length,
  };

  return (
    <div>
      <PageHeader
        eyebrow="Agent Control Centre"
        title="Topology"
        subtitle="Force-directed view of the 67-agent swarm. Domain clustering, parent–child edges, live status. Drag nodes, zoom, click to open."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <Stat label="Total" value={String(AGENTS.length)} hex="#A78BFA" />
        <Stat label="Running" value={String(stats.running)} hex="#10B981" />
        <Stat label="Awaiting HITL" value={String(stats.waiting)} hex="#F59E0B" />
        <Stat label="Idle" value={String(stats.idle)} hex="#94A3B8" />
      </div>

      <div className="glass relative overflow-hidden">
        <div className="absolute top-3 left-3 z-10 flex items-center gap-2 text-[11px] text-muted">
          <span className="dot running" /> Active
          <span className="dot idle ml-2" /> Idle
          <span className="dot waiting ml-2" /> HITL
        </div>
        <div className="absolute top-3 right-3 z-10 flex items-center gap-2 text-[11px] text-muted">
          <span className="chip" style={{ color: domainColor('content'), borderColor: domainColor('content') + '55' }}>Content</span>
          <span className="chip" style={{ color: domainColor('vendor'), borderColor: domainColor('vendor') + '55' }}>Vendor</span>
          <span className="chip" style={{ color: domainColor('admin'), borderColor: domainColor('admin') + '55' }}>Admin</span>
          <span className="chip" style={{ color: domainColor('mis'), borderColor: domainColor('mis') + '55' }}>MIS</span>
          <span className="chip" style={{ color: domainColor('analytics'), borderColor: domainColor('analytics') + '55' }}>Analytics</span>
        </div>
        <svg ref={svgRef} className="w-full" style={{ height: 600 }} />

        {hovered && (
          <div className="absolute bottom-3 left-3 right-3 md:right-auto md:max-w-md glass p-4 pointer-events-none">
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
                style={{ background: domainColor(hovered.domain) + '1a', border: `1px solid ${domainColor(hovered.domain)}33` }}>
                <Bot className="w-3.5 h-3.5" style={{ color: domainColor(hovered.domain) }} />
              </div>
              <div>
                <div className="font-display text-[13px] font-semibold">{hovered.name}</div>
                <div className="text-[11px] text-muted mb-1.5 capitalize">{hovered.domain === 'mis' ? 'MIS' : hovered.domain} · {hovered.level}</div>
                <p className="text-[12px] text-secondary line-clamp-2">{hovered.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="text-[11.5px] text-muted text-center mt-3">
        <Activity className="w-3 h-3 inline mr-1" />
        Tip: drag any node to reposition · scroll to zoom · click to open agent detail
      </p>

      <style>{`.pulse-ring { animation: pulse-ring-anim 1.6s ease-out infinite; transform-origin: center; }
      @keyframes pulse-ring-anim {
        0% { transform: scale(0.95); opacity: 0.6; }
        70%,100% { transform: scale(2); opacity: 0; }
      }`}</style>
    </div>
  );
}

function Stat({ label, value, hex }: { label: string; value: string; hex: string }) {
  return (
    <div className="glass p-4">
      <div className="text-[11px] uppercase tracking-wider text-muted mb-1.5">{label}</div>
      <div className="font-display text-2xl font-bold" style={{ color: hex }}>{value}</div>
    </div>
  );
}
