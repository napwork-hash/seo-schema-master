
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { TreeDataNode } from '../types';

interface TreeViewProps {
  data: any;
}

const TreeView: React.FC<TreeViewProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  const transformToTree = (obj: any, name: string = "root"): TreeDataNode => {
    if (obj === null || obj === undefined) return { name, type: 'null' };
    
    if (Array.isArray(obj)) {
      return {
        name,
        type: 'array',
        children: obj.slice(0, 5).map((item, i) => transformToTree(item, `[${i}]`))
      };
    }
    
    if (typeof obj === 'object') {
      return {
        name,
        type: 'object',
        children: Object.entries(obj).map(([key, value]) => transformToTree(value, key))
      };
    }
    
    return { name: `${name}: ${obj}`, type: typeof obj };
  };

  useEffect(() => {
    if (!svgRef.current || !data) return;

    const margin = { top: 20, right: 120, bottom: 20, left: 120 };
    const width = 800;
    const height = 500;
    const treeData = transformToTree(data);

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const tree = d3.tree<TreeDataNode>().size([height - margin.top - margin.bottom, width - margin.left - margin.right]);
    const root = d3.hierarchy(treeData);
    tree(root);

    // Links
    g.selectAll(".link")
      .data(root.links())
      .enter().append("path")
      .attr("class", "link")
      .attr("fill", "none")
      .attr("stroke", "#475569")
      .attr("stroke-width", "1.5px")
      .attr("d", d3.linkHorizontal<any, any>()
        .x((d: any) => d.y)
        .y((d: any) => d.x));

    // Nodes
    const node = g.selectAll(".node")
      .data(root.descendants())
      .enter().append("g")
      .attr("class", "node")
      .attr("transform", (d: any) => `translate(${d.y},${d.x})`);

    node.append("circle")
      .attr("r", 5)
      .attr("fill", (d: any) => d.data.children ? "#6366f1" : "#10b981")
      .attr("stroke", "#1e293b")
      .attr("stroke-width", "1px");

    node.append("text")
      .attr("dy", ".35em")
      .attr("x", (d: any) => d.data.children ? -10 : 10)
      .attr("text-anchor", (d: any) => d.data.children ? "end" : "start")
      .text((d: any) => d.data.name)
      .attr("fill", "#e2e8f0")
      .style("font-size", "12px")
      .style("font-family", "sans-serif");

  }, [data]);

  return (
    <div className="w-full h-full overflow-auto bg-slate-900/50 rounded-xl p-4 border border-slate-700">
      <svg ref={svgRef} width="800" height="500" className="mx-auto" />
    </div>
  );
};

export default TreeView;
