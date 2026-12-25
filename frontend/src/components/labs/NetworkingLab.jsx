import { useState } from 'react';
import { Globe, ArrowRight, Wrench } from 'lucide-react';

const OSI_LAYERS = [
  {
    layer: 7,
    name: 'Application',
    pdu: 'Data',
    protocols: 'HTTP/HTTPS, DNS, SMTP, DHCP',
    purpose: 'Interfaces directly with user applications (web browsers, REST clients, email) to initiate network requests.',
  },
  {
    layer: 6,
    name: 'Presentation',
    pdu: 'Data',
    protocols: 'TLS/SSL, JSON, UTF-8',
    purpose: 'Handles data formatting, character encoding, compression, and TLS encryption/decryption.',
  },
  {
    layer: 5,
    name: 'Session',
    pdu: 'Data',
    protocols: 'NetBIOS, RPC, Session Tokens',
    purpose: 'Establishes, maintains, and terminates communication sessions between client and server.',
  },
  {
    layer: 4,
    name: 'Transport',
    pdu: 'Segment / Datagram',
    protocols: 'TCP, UDP',
    purpose: 'Provides port-to-port delivery (e.g., port 443), flow control, and reliable ordering (TCP) or low-latency transfer (UDP).',
  },
  {
    layer: 3,
    name: 'Network',
    pdu: 'Packet',
    protocols: 'IPv4, IPv6, ICMP, OSPF',
    purpose: 'Handles logical IP addressing, subnetting, and routing packets across interconnected networks.',
  },
  {
    layer: 2,
    name: 'Data Link',
    pdu: 'Frame',
    protocols: 'Ethernet (802.3), ARP, VLAN (802.1Q)',
    purpose: 'Manages physical MAC addressing, local LAN switching, VLAN tagging, and frame error detection.',
  },
  {
    layer: 1,
    name: 'Physical',
    pdu: 'Bits',
    protocols: 'UTP Cat6, Fiber Optic, Wi-Fi RF',
    purpose: 'Transmits raw binary bitstreams as electrical, optical, or radio signals across physical media.',
  },
];

const DNS_STEPS = [
  { node: 'Browser Cache', desc: 'Checks local cache for dayacreatives.com IP' },
  { node: 'Recursive Resolver', desc: 'ISP/8.8.8.8 resolver queries DNS hierarchy' },
  { node: 'Root & .com TLD', desc: 'Points resolver to authoritative nameservers' },
  { node: 'Authoritative DNS', desc: 'Returns A-record IP address to client' },
  { node: 'TCP + HTTPS', desc: 'Client opens port 443 TLS connection to server' },
];

const TRIAGE_SCENARIOS = [
  {
    id: 'no-internet',
    symptom: 'Workstation has 169.254.x.x APIPA address',
    layerCheck: 'Layer 2 / Layer 3 (DHCP & VLAN)',
    steps: [
      'Verify physical link / switch port status and VLAN assignment.',
      'Run ipconfig /release && ipconfig /renew (Windows) or dhclient (Ubuntu CLI).',
      'Confirm DHCP server scope availability and gateway reachability via ping.',
    ],
  },
  {
    id: 'dns-fail',
    symptom: 'IP ping succeeds, domain name fails to load',
    layerCheck: 'Layer 7 (DNS Resolution)',
    steps: [
      'Test resolution with nslookup / dig against configured DNS server.',
      'Check local hosts file and flush stale DNS resolver cache.',
      'Verify UDP/TCP port 53 reachability and primary/secondary DNS settings.',
    ],
  },
  {
    id: 'service-down',
    symptom: 'Linux web app unreachable on HTTPS',
    layerCheck: 'OS Service & Firewall (Ubuntu CLI)',
    steps: [
      'Inspect service health using systemctl status and application logs.',
      'Verify listening ports (80/443) via ss -tulpn and reverse proxy config.',
      'Confirm UFW / firewall rules and SSL certificate validity.',
    ],
  },
];

export function NetworkingLab() {
  const [selectedLayer, setSelectedLayer] = useState(OSI_LAYERS[0]);
  const [dnsStep, setDnsStep] = useState(0);
  const [triageId, setTriageId] = useState(TRIAGE_SCENARIOS[0].id);

  const activeTriage =
    TRIAGE_SCENARIOS.find((t) => t.id === triageId) || TRIAGE_SCENARIOS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            Lab 02 · Interactive Conceptual Model
          </span>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            OSI 7-Layer Inspector, DNS Flow &amp; IT Support Triage
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: 7 OSI Layers */}
        <div className="lg:col-span-6 space-y-1.5">
          {OSI_LAYERS.map((item) => {
            const active = selectedLayer.layer === item.layer;
            return (
              <button
                key={item.layer}
                type="button"
                onClick={() => setSelectedLayer(item)}
                className={`w-full flex items-center justify-between rounded-2xl border px-4 py-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs font-bold text-[var(--accent)] w-6">
                    L{item.layer}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                    {item.name} Layer
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {item.pdu}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Layer Inspector + DNS Stepper */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--accent)]">
                Layer {selectedLayer.layer} — {selectedLayer.name}
              </span>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                PDU: {selectedLayer.pdu}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {selectedLayer.purpose}
            </p>
            <div className="pt-2 border-t border-[var(--border-subtle)]">
              <span className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                Key Protocols &amp; Concepts:
              </span>
              <p className="font-mono-tech text-xs text-[var(--text-primary)] mt-1">
                {selectedLayer.protocols}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>DNS Resolution Walkthrough</span>
              </span>
              <button
                type="button"
                onClick={() => setDnsStep((prev) => (prev + 1) % DNS_STEPS.length)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-[11px] font-medium cursor-pointer"
              >
                <span>Next Hop</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-1.5">
              {DNS_STEPS.map((step, idx) => (
                <div
                  key={step.node}
                  onClick={() => setDnsStep(idx)}
                  className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-xs cursor-pointer border transition-colors ${
                    dnsStep === idx
                      ? 'border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--text-primary)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]'
                  }`}
                >
                  <span className="font-medium">
                    {idx + 1}. {step.node}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)] text-right ml-2">
                    {step.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* IT Support & Network Troubleshooting Triage */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
            <Wrench className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>IT Support &amp; Network Troubleshooting Checklist</span>
          </span>
          <span className="text-[11px] font-semibold text-[var(--accent)]">
            {activeTriage.layerCheck}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {TRIAGE_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setTriageId(sc.id)}
              className={`px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                triageId === sc.id
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
              }`}
            >
              {sc.symptom}
            </button>
          ))}
        </div>

        <ol className="space-y-1.5 pt-1">
          {activeTriage.steps.map((step, idx) => (
            <li
              key={step}
              className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
            >
              <span className="font-mono-tech text-[11px] font-semibold text-[var(--accent)] mt-0.5">
                0{idx + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
