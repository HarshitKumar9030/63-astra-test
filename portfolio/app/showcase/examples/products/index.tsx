"use client";

import { Stage, Text, Window, Row, Bar } from "../../kit";
import {
  CheckCircle2,
  FileText,
  ImageIcon,
  FileCode2,
  Folder,
  Clock3,
  Inbox,
  Link2,
  FolderOpen,
} from "lucide-react";
import "./card.css";

const files = [
  [FileText, "Project brief.md", "12 KB"],
  [ImageIcon, "Courtyard.jpg", "2.4 MB"],
  [FileCode2, "Tokens.json", "8 KB"],
  [Folder, "References", "6 files"],
  [Folder, "Archive", "3 files"],
] as const;

export default function Product({ pier }: { pier: boolean }) {
  return (
    <Stage
      width={600}
      height={440}
      fill
      compact={{ below: 490, width: 358, height: 330 }}
      className={pier ? "sc-card pier-ui" : "sc-card folio-ui"}
      accent="#1666ef"
    >
      {(_, __, layout) => {
        const compact = layout === "compact";
        return (
          <>
            <Window
              url={pier ? "getpier.dev" : "folioo.tech"}
              className="sc-window"
            >
              {!compact && (
                <div className="sc-sidebar">
                  {pier
                    ? [
                        [Inbox, "Inbox"],
                        [FolderOpen, "Projects"],
                        [Clock3, "Recent"],
                      ].map(([Glyph, label]: [typeof Inbox, string]) => (
                        <Row
                          key={label}
                          selected={label === "Projects"}
                          lead={<Glyph size={16} />}
                          title={<Text>{label}</Text>}
                        />
                      ))
                    : [1, 2, 3, 4].map((n) => (
                        <div className="page-thumb" key={n}>
                          <Bar w={46} tone={4} />
                          <Bar w={64} />
                          <Bar w={52} />
                        </div>
                      ))}
                </div>
              )}
              {pier ? (
                <div className="sc-main">
                  <div className="sc-title">harshit.page</div>
                  {files
                    .slice(0, compact ? 3 : 5)
                    .map(([Glyph, label, size], i) => (
                      <Row
                        pad={compact ? 8 : 12}
                        key={label}
                        selected={i === 1}
                        className="sc-row"
                        lead={<Glyph size={16} />}
                        title={<Text>{label}</Text>}
                      >
                        <Text className="file-size">{size}</Text>
                      </Row>
                    ))}
                </div>
              ) : (
                <div className="proposal">
                  <div className="proposal-art">
                    <span>Campaign proposal</span>
                    <div>In Bloom</div>
                  </div>
                  <div className="proposal-outline">
                    <Bar w={122} h={12} tone={4} />
                    <Bar w={217} />
                    <Bar w={172} />
                  </div>
                </div>
              )}
            </Window>
            <div className="sc-detail">
              {pier ? (
                <div className="file-photo" />
              ) : (
                <span className="link-disc">
                  <Link2 size={20} />
                </span>
              )}
              <div>
                <Text className="sc-name">
                  {pier ? "Courtyard.jpg" : "Proposal link"}
                </Text>
                <div className="sync">
                  <CheckCircle2 size={14} />
                  {pier ? "Shared with agents" : "Copied to clipboard"}
                </div>
              </div>
            </div>
          </>
        );
      }}
    </Stage>
  );
}
