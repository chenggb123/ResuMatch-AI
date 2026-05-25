'use client';

import AppLayout from '@/components/layout/AppLayout';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { TagPill } from '@/components/ui/Tag';
import ProgressBar from '@/components/ui/ProgressBar';

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-medium text-[#085041] mb-4 mt-8 first:mt-0">{children}</h2>;
}

function ColorSwatch({ name, value, textClass }: { name: string; value: string; textClass?: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg border border-[#F0F0F0]" style={{ background: value }} />
      <div>
        <div className="text-sm font-medium text-[#1A1A1A]">{name}</div>
        <div className={`text-xs ${textClass || 'text-[#888]'}`}>{value}</div>
      </div>
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <AppLayout currentPath="/design-system">
      <div className="max-w-[900px]">
        <h1 className="text-[28px] font-medium leading-tight mb-1">设计系统预览</h1>
        <p className="text-sm text-[#888] mb-8">ResuMatch AI 设计令牌与组件库</p>

        {/* ─── Colors ─────────────────────────── */}
        <SectionTitle>颜色 / Colors</SectionTitle>
        <Card className="mb-6">
          <h3 className="text-sm font-medium text-[#1A1A1A] mb-3">品牌色 Mint Palette</h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
            <ColorSwatch name="Mint 50" value="#F0FBF6" />
            <ColorSwatch name="Mint 100" value="#E1F5EE" />
            <ColorSwatch name="Mint 200" value="#C3EBDD" />
            <ColorSwatch name="Mint 400" value="#7FD1AE" />
            <ColorSwatch name="Mint 500" value="#5BBF97" />
            <ColorSwatch name="Mint 600" value="#0F6E56" textClass="text-white" />
          </div>
        </Card>

        <Card className="mb-6">
          <h3 className="text-sm font-medium text-[#1A1A1A] mb-3">语义色 Semantic</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <ColorSwatch name="Success" value="#7FD1AE" />
            <ColorSwatch name="Warning" value="#EF9F27" />
            <ColorSwatch name="Danger" value="#E24B4A" />
            <ColorSwatch name="Info" value="#378ADD" />
          </div>
        </Card>

        <Card className="mb-6">
          <h3 className="text-sm font-medium text-[#1A1A1A] mb-3">中性色 Neutrals</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <ColorSwatch name="Cream" value="#FAFBF9" />
            <ColorSwatch name="Warm Gray" value="#F5F4F1" />
            <ColorSwatch name="Text Primary" value="#1A1A1A" />
            <ColorSwatch name="Text Secondary" value="#666666" />
            <ColorSwatch name="Text Tertiary" value="#888888" />
            <ColorSwatch name="Border Light" value="#F0F0F0" />
            <ColorSwatch name="Border Input" value="#E0E0E0" />
          </div>
        </Card>

        {/* ─── Typography ─────────────────────── */}
        <SectionTitle>字体 / Typography</SectionTitle>
        <Card className="mb-6">
          <div className="flex flex-col gap-3">
            <div>
              <div className="text-[32px] font-medium leading-tight">字体尺寸 32px Heading</div>
              <div className="text-xs text-[#888]">text-[32px] / font-medium</div>
            </div>
            <div>
              <div className="text-[24px] font-medium leading-tight">字体尺寸 24px Heading</div>
              <div className="text-xs text-[#888]">text-[24px] / font-medium</div>
            </div>
            <div>
              <div className="text-lg font-medium">字体尺寸 18px Heading</div>
              <div className="text-xs text-[#888]">text-lg / font-medium</div>
            </div>
            <div>
              <div className="text-base font-medium">字体尺寸 16px Heading</div>
              <div className="text-xs text-[#888]">text-base / font-medium</div>
            </div>
            <div>
              <div className="text-sm">字体尺寸 14px Body — 正文默认大小</div>
              <div className="text-xs text-[#888]">text-sm / 默认正文</div>
            </div>
            <div>
              <div className="text-xs">字体尺寸 12px Caption — 辅助说明文字</div>
              <div className="text-xs text-[#888]">text-xs / 辅助文字</div>
            </div>
            <div>
              <div className="text-[11px]">字体尺寸 11px Small — 极简标注</div>
              <div className="text-xs text-[#888]">text-[11px] / 小标签</div>
            </div>
          </div>
        </Card>

        {/* ─── Spacing ─────────────────────────── */}
        <SectionTitle>间距 / Spacing (4px Grid)</SectionTitle>
        <Card className="mb-6">
          <div className="flex flex-col gap-2">
            {[
              { name: 'space-1', px: 4 },
              { name: 'space-2', px: 8 },
              { name: 'space-3', px: 12 },
              { name: 'space-4', px: 16 },
              { name: 'space-5', px: 20 },
              { name: 'space-6', px: 24 },
              { name: 'space-8', px: 32 },
              { name: 'space-10', px: 40 },
            ].map((s) => (
              <div key={s.name} className="flex items-center gap-3">
                <span className="text-xs text-[#888] min-w-[72px]">{s.name}</span>
                <div className="h-5 rounded bg-[#7FD1AE] opacity-40" style={{ width: s.px }} />
                <span className="text-xs text-[#666]">{s.px}px</span>
              </div>
            ))}
          </div>
        </Card>

        {/* ─── Radius ──────────────────────────── */}
        <SectionTitle>圆角 / Border Radius</SectionTitle>
        <Card className="mb-6">
          <div className="flex flex-wrap gap-4">
            {[
              { name: 'sm', val: 6 },
              { name: 'md', val: 8 },
              { name: 'lg', val: 12 },
              { name: 'xl', val: 16 },
              { name: 'full', val: 9999 },
            ].map((r) => (
              <div key={r.name} className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 bg-[#E1F5EE] border border-[#7FD1AE]" style={{ borderRadius: r.val }} />
                <span className="text-xs text-[#888]">{r.name} ({r.val}px)</span>
              </div>
            ))}
          </div>
        </Card>

        {/* ─── Shadows ─────────────────────────── */}
        <SectionTitle>阴影 / Shadows</SectionTitle>
        <Card className="mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { name: 'xs', shadow: '0 1px 2px rgba(0,0,0,0.03)' },
              { name: 'sm', shadow: '0 1px 3px rgba(0,0,0,0.04)' },
              { name: 'md', shadow: '0 2px 12px rgba(0,0,0,0.06)' },
              { name: 'lg', shadow: '0 4px 24px rgba(0,0,0,0.08)' },
            ].map((s) => (
              <div key={s.name} className="flex flex-col items-center gap-2">
                <div className="w-full h-20 bg-white rounded-xl flex items-center justify-center" style={{ boxShadow: s.shadow }}>
                  <span className="text-lg font-medium text-[#7FD1AE]">{s.name}</span>
                </div>
                <span className="text-[10px] text-[#888] text-center">{s.shadow}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* ─── Components ──────────────────────── */}
        <SectionTitle>按钮 / Button</SectionTitle>
        <Card className="mb-6 flex flex-wrap gap-3 items-center">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="lg">Large</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </Card>

        <SectionTitle>标签 / Badge</SectionTitle>
        <Card className="mb-6 flex flex-wrap gap-3 items-center">
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="neutral">Neutral</Badge>
        </Card>

        <SectionTitle>标签胶囊 / TagPill</SectionTitle>
        <Card className="mb-6 flex flex-wrap gap-2 items-center">
          <TagPill variant="success">React</TagPill>
          <TagPill variant="success">TypeScript</TagPill>
          <TagPill variant="success">3年+</TagPill>
          <TagPill variant="fail">未匹配</TagPill>
        </Card>

        <SectionTitle>输入控件 / Input</SectionTitle>
        <Card className="mb-6 flex flex-col gap-4 max-w-[400px]">
          <Input placeholder="默认输入框..." />
          <Select>
            <option>选项 1</option>
            <option>选项 2</option>
            <option>选项 3</option>
          </Select>
          <Textarea placeholder="多行文本输入..." className="min-h-[120px]" />
        </Card>

        <SectionTitle>进度条 / ProgressBar</SectionTitle>
        <Card className="mb-6 flex flex-col gap-3 max-w-[400px]">
          <ProgressBar value={25} />
          <ProgressBar value={50} />
          <ProgressBar value={75} />
          <ProgressBar value={100} />
          <ProgressBar value={60} />
        </Card>

        <SectionTitle>卡片 / Card</SectionTitle>
        <Card className="mb-6">
          <p className="text-sm text-[#1A1A1A]">默认卡片 — 用于内容分组</p>
        </Card>
        <Card borderedAccent className="mb-6">
          <p className="text-sm text-[#1A1A1A]">带左侧强调色卡片 — 用于突出内容</p>
        </Card>
        <Card hoverable className="mb-6">
          <p className="text-sm text-[#1A1A1A]">可悬浮卡片 — 带 hover 阴影效果</p>
        </Card>
      </div>
    </AppLayout>
  );
}
