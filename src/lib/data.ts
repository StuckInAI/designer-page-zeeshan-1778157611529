export type ButtonCategory = {
  id: string;
  label: string;
  icon: string;
  count: number;
  description: string;
};

export type ButtonComponent = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  tags: string[];
  jsxCode: string;
  cssCode: string;
};

export const CATEGORIES: ButtonCategory[] = [
  { id: 'primary', label: 'Primary', icon: '🎯', count: 4, description: 'Main call-to-action buttons' },
  { id: 'secondary', label: 'Secondary', icon: '🔲', count: 4, description: 'Supporting action buttons' },
  { id: 'icon', label: 'Icon Buttons', icon: '✨', count: 4, description: 'Buttons with icons' },
  { id: 'animated', label: 'Animated', icon: '🎬', count: 4, description: 'Buttons with animations' },
  { id: 'state', label: 'State Buttons', icon: '🔄', count: 4, description: 'Stateful interactive buttons' },
  { id: 'special', label: 'Special', icon: '💎', count: 4, description: 'Unique and creative buttons' },
];

export const COMPONENTS: ButtonComponent[] = [
  {
    id: 'primary-solid',
    name: 'Primary Solid',
    description: 'A bold, filled button for primary actions. Uses indigo as the brand color with a hover lift effect.',
    categoryId: 'primary',
    tags: ['primary', 'solid', 'filled', 'hover'],
    jsxCode: `function PrimaryButton() {
  return (
    <button className="btn-primary-solid">
      Get Started
    </button>
  );
}`,
    cssCode: `.btn-primary-solid {
  padding: 0.625rem 1.5rem;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
}
.btn-primary-solid:hover {
  background: #4f46e5;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(99,102,241,0.4);
}
.btn-primary-solid:active { transform: translateY(0); }`,
  },
  {
    id: 'primary-gradient',
    name: 'Gradient Button',
    description: 'Eye-catching gradient from indigo to pink. Great for hero sections and marketing pages.',
    categoryId: 'primary',
    tags: ['gradient', 'colorful', 'primary', 'marketing'],
    jsxCode: `function GradientButton() {
  return (
    <button className="btn-gradient">
      Explore Now
    </button>
  );
}`,
    cssCode: `.btn-gradient {
  padding: 0.625rem 1.75rem;
  background: linear-gradient(135deg, #6366f1, #ec4899);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;
}
.btn-gradient:hover { opacity: 0.9; transform: translateY(-2px); }
.btn-gradient:active { transform: translateY(0); }`,
  },
  {
    id: 'primary-pill',
    name: 'Pill Button',
    description: 'Fully rounded pill shape for a modern, friendly appearance. Often used in subscription CTAs.',
    categoryId: 'primary',
    tags: ['pill', 'rounded', 'primary', 'modern'],
    jsxCode: `function PillButton() {
  return (
    <button className="btn-pill">
      Subscribe
    </button>
  );
}`,
    cssCode: `.btn-pill {
  padding: 0.625rem 2rem;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 9999px;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s;
}
.btn-pill:hover { background: #4f46e5; box-shadow: 0 4px 16px rgba(99,102,241,0.45); }`,
  },
  {
    id: 'primary-3d',
    name: '3D Button',
    description: 'Gives a tactile 3D pressed feel using box-shadow offset. Satisfying click interaction.',
    categoryId: 'primary',
    tags: ['3d', 'shadow', 'tactile', 'interactive'],
    jsxCode: `function Button3D() {
  return (
    <button className="btn-3d">
      Push Me
    </button>
  );
}`,
    cssCode: `.btn-3d {
  padding: 0.625rem 1.75rem;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 0 #3730a3;
  transition: box-shadow 0.1s, transform 0.1s;
}
.btn-3d:hover { background: #5254cc; }
.btn-3d:active { box-shadow: 0 2px 0 #3730a3; transform: translateY(4px); }`,
  },
  {
    id: 'secondary-outline',
    name: 'Outline Button',
    description: 'Transparent background with a visible border. Fills on hover for a slick transition effect.',
    categoryId: 'secondary',
    tags: ['outline', 'border', 'secondary', 'minimal'],
    jsxCode: `function OutlineButton() {
  return (
    <button className="btn-outline">
      Learn More
    </button>
  );
}`,
    cssCode: `.btn-outline {
  padding: 0.625rem 1.5rem;
  background: transparent;
  color: #6366f1;
  border: 2px solid #6366f1;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.btn-outline:hover { background: #6366f1; color: white; }`,
  },
  {
    id: 'secondary-ghost',
    name: 'Ghost Button',
    description: 'Nearly invisible until hovered. Perfect for low-priority actions or secondary navigation.',
    categoryId: 'secondary',
    tags: ['ghost', 'minimal', 'subtle', 'secondary'],
    jsxCode: `function GhostButton() {
  return (
    <button className="btn-ghost">
      Cancel
    </button>
  );
}`,
    cssCode: `.btn-ghost {
  padding: 0.625rem 1.5rem;
  background: transparent;
  color: #8888a4;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.btn-ghost:hover { background: rgba(99,102,241,0.12); color: #6366f1; }`,
  },
  {
    id: 'secondary-glass',
    name: 'Glass Button',
    description: 'Frosted-glass aesthetic using backdrop-filter blur. Ideal for overlay and hero sections.',
    categoryId: 'secondary',
    tags: ['glass', 'blur', 'frosted', 'modern'],
    jsxCode: `function GlassButton() {
  return (
    <button className="btn-glass">
      View Details
    </button>
  );
}`,
    cssCode: `.btn-glass {
  padding: 0.625rem 1.5rem;
  background: rgba(255,255,255,0.08);
  color: white;
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: background 0.2s, border-color 0.2s;
}
.btn-glass:hover { background: rgba(255,255,255,0.14); border-color: rgba(255,255,255,0.3); }`,
  },
  {
    id: 'secondary-link',
    name: 'Link Button',
    description: 'Styled as inline text with an animated underline on hover. Great for navigation contexts.',
    categoryId: 'secondary',
    tags: ['link', 'text', 'underline', 'inline'],
    jsxCode: `function LinkButton() {
  return (
    <button className="btn-link">
      Read Documentation →
    </button>
  );
}`,
    cssCode: `.btn-link {
  padding: 0.25rem 0.125rem;
  background: transparent;
  color: #6366f1;
  border: none;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  position: relative;
}
.btn-link::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0;
  width: 0; height: 2px;
  background: #6366f1;
  transition: width 0.25s ease;
}
.btn-link:hover::after { width: 100%; }`,
  },
  {
    id: 'icon-circle',
    name: 'Icon Circle Button',
    description: 'Circular button with just an icon. Scales up on hover for a playful feel.',
    categoryId: 'icon',
    tags: ['icon', 'circle', 'round', 'minimal'],
    jsxCode: `import { Heart } from 'lucide-react';

function IconCircleButton() {
  return (
    <button className="btn-icon-circle">
      <Heart size={18} />
    </button>
  );
}`,
    cssCode: `.btn-icon-circle {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: rgba(99,102,241,0.12);
  color: #6366f1;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
}
.btn-icon-circle:hover { background: rgba(99,102,241,0.25); transform: scale(1.1); }`,
  },
  {
    id: 'icon-labeled',
    name: 'Icon + Label Button',
    description: 'Combines a leading icon with a text label for clear action communication.',
    categoryId: 'icon',
    tags: ['icon', 'label', 'leading', 'action'],
    jsxCode: `import { Download } from 'lucide-react';

function IconLabelButton() {
  return (
    <button className="btn-icon-label">
      <Download size={16} />
      Download
    </button>
  );
}`,
    cssCode: `.btn-icon-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
}
.btn-icon-label:hover { background: #4f46e5; transform: translateY(-1px); }`,
  },
  {
    id: 'icon-trailing',
    name: 'Trailing Icon Button',
    description: 'Icon placed after the text to indicate direction or next step. Fills on hover.',
    categoryId: 'icon',
    tags: ['icon', 'trailing', 'arrow', 'direction'],
    jsxCode: `import { ArrowRight } from 'lucide-react';

function TrailingIconButton() {
  return (
    <button className="btn-icon-trailing">
      Next Step
      <ArrowRight size={16} />
    </button>
  );
}`,
    cssCode: `.btn-icon-trailing {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  background: transparent;
  color: #6366f1;
  border: 2px solid #6366f1;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-icon-trailing:hover { background: #6366f1; color: white; }`,
  },
  {
    id: 'icon-floating',
    name: 'Floating Action Button',
    description: 'Classic FAB pattern with gradient and rotation on hover. Perfect for primary create actions.',
    categoryId: 'icon',
    tags: ['fab', 'floating', 'action', 'gradient'],
    jsxCode: `import { Plus } from 'lucide-react';

function FloatingActionButton() {
  return (
    <button className="btn-fab">
      <Plus size={22} />
    </button>
  );
}`,
    cssCode: `.btn-fab {
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #ec4899);
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(99,102,241,0.5);
  transition: transform 0.2s, box-shadow 0.2s;
}
.btn-fab:hover { transform: scale(1.1) rotate(90deg); box-shadow: 0 6px 28px rgba(99,102,241,0.65); }`,
  },
  {
    id: 'animated-ripple',
    name: 'Ripple Effect Button',
    description: 'Material-inspired ripple that emanates from the click position using dynamic DOM injection.',
    categoryId: 'animated',
    tags: ['ripple', 'material', 'animation', 'click'],
    jsxCode: `function RippleButton() {
  function handleClick(e) {
    const btn = e.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;
    const rect = btn.getBoundingClientRect();
    circle.style.cssText =
      'position:absolute;border-radius:50%;' +
      'width:' + diameter + 'px;height:' + diameter + 'px;' +
      'top:' + (e.clientY - rect.top - radius) + 'px;' +
      'left:' + (e.clientX - rect.left - radius) + 'px;' +
      'animation:ripple 0.6s linear;' +
      'background:rgba(255,255,255,0.4);pointer-events:none;';
    btn.appendChild(circle);
    circle.addEventListener('animationend', () => circle.remove());
  }
  return (
    <button className="btn-ripple" onClick={handleClick}>
      Click Me
    </button>
  );
}`,
    cssCode: `.btn-ripple {
  position: relative;
  overflow: hidden;
  padding: 0.625rem 1.5rem;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
}
@keyframes ripple {
  to { transform: scale(4); opacity: 0; }
}`,
  },
  {
    id: 'animated-pulse',
    name: 'Pulse Glow Button',
    description: 'Continuously pulsing glow animation to draw attention. Ideal for urgent CTAs.',
    categoryId: 'animated',
    tags: ['pulse', 'glow', 'animation', 'attention'],
    jsxCode: `function PulseButton() {
  return (
    <button className="btn-pulse">
      Live Now
    </button>
  );
}`,
    cssCode: `.btn-pulse {
  padding: 0.625rem 1.5rem;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  animation: pulseGlow 2s infinite;
}
@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(239,68,68,0.5); }
  50% { box-shadow: 0 0 0 12px rgba(239,68,68,0); }
}`,
  },
  {
    id: 'animated-slide',
    name: 'Slide Fill Button',
    description: 'Background slides in from the left on hover using a CSS pseudo-element. Smooth and elegant.',
    categoryId: 'animated',
    tags: ['slide', 'fill', 'hover', 'animation'],
    jsxCode: `function SlideButton() {
  return (
    <button className="btn-slide">
      Hover Me
    </button>
  );
}`,
    cssCode: `.btn-slide {
  position: relative;
  overflow: hidden;
  padding: 0.625rem 1.5rem;
  background: transparent;
  color: #6366f1;
  border: 2px solid #6366f1;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  z-index: 0;
}
.btn-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  background: #6366f1;
  transform: translateX(-100%);
  transition: transform 0.3s ease;
  z-index: -1;
}
.btn-slide:hover { color: white; }
.btn-slide:hover::before { transform: translateX(0); }`,
  },
  {
    id: 'animated-shake',
    name: 'Shake Alert Button',
    description: 'Shakes horizontally on hover to grab attention. Great for notifications or warnings.',
    categoryId: 'animated',
    tags: ['shake', 'alert', 'animation', 'attention'],
    jsxCode: `function ShakeButton() {
  return (
    <button className="btn-shake">
      🔔 Alert
    </button>
  );
}`,
    cssCode: `.btn-shake {
  padding: 0.625rem 1.5rem;
  background: #f59e0b;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
}
.btn-shake:hover { animation: shake 0.4s ease; }
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-4px); }
  40% { transform: translateX(4px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}`,
  },
  {
    id: 'state-loading',
    name: 'Loading State Button',
    description: 'Transitions to a loading spinner while async work completes. Prevents double-submission.',
    categoryId: 'state',
    tags: ['loading', 'async', 'spinner', 'state'],
    jsxCode: `import { useState } from 'react';

function LoadingButton() {
  const [loading, setLoading] = useState(false);
  function handleClick() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }
  return (
    <button
      className={loading ? 'btn-loading loading-active' : 'btn-loading'}
      onClick={handleClick}
      disabled={loading}
    >
      {loading && <span className="spinner" />}
      {loading ? 'Processing...' : 'Submit'}
    </button>
  );
}`,
    cssCode: `.btn-loading {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.5rem;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}
.loading-active { opacity: 0.75; cursor: not-allowed; }
.spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  display: inline-block;
}
@keyframes spin { to { transform: rotate(360deg); } }`,
  },
  {
    id: 'state-success',
    name: 'Success State Button',
    description: 'Changes to green with a checkmark after a successful action. Provides clear feedback.',
    categoryId: 'state',
    tags: ['success', 'feedback', 'state', 'checkmark'],
    jsxCode: `import { useState } from 'react';
import { Check } from 'lucide-react';

function SuccessButton() {
  const [done, setDone] = useState(false);
  function handleClick() {
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  }
  return (
    <button
      className={done ? 'btn-success success-active' : 'btn-success'}
      onClick={handleClick}
    >
      {done && <Check size={16} />}
      {done ? 'Saved!' : 'Save Changes'}
    </button>
  );
}`,
    cssCode: `.btn-success {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.5rem;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  min-width: 148px;
  justify-content: center;
}
.success-active { background: #22c55e; }`,
  },
  {
    id: 'state-disabled',
    name: 'Disabled Button',
    description: 'Visually communicates unavailability. Uses muted colors and blocked pointer events.',
    categoryId: 'state',
    tags: ['disabled', 'state', 'unavailable', 'form'],
    jsxCode: `function DisabledButton() {
  return (
    <div style={{ display: 'inline-block', cursor: 'not-allowed' }}>
      <button className="btn-disabled" disabled>
        Continue
      </button>
    </div>
  );
}`,
    cssCode: `.btn-disabled {
  padding: 0.625rem 1.5rem;
  background: #4b4b62;
  color: #8888a4;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: not-allowed;
  pointer-events: none;
}`,
  },
  {
    id: 'state-toggle',
    name: 'Toggle Button',
    description: 'Bi-state toggle that visually switches between active and inactive. Perfect for settings.',
    categoryId: 'state',
    tags: ['toggle', 'state', 'switch', 'interactive'],
    jsxCode: `import { useState } from 'react';

function ToggleButton() {
  const [active, setActive] = useState(false);
  return (
    <button
      className={active ? 'btn-toggle toggle-active' : 'btn-toggle'}
      onClick={() => setActive(!active)}
    >
      {active ? '🔔 Notifications On' : '🔕 Notifications Off'}
    </button>
  );
}`,
    cssCode: `.btn-toggle {
  padding: 0.625rem 1.5rem;
  background: rgba(255,255,255,0.07);
  color: #8888a4;
  border: 2px solid #2e2e3e;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s;
}
.toggle-active {
  background: rgba(99,102,241,0.15);
  color: #6366f1;
  border-color: #6366f1;
}`,
  },
  {
    id: 'special-neon',
    name: 'Neon Glow Button',
    description: 'Cyberpunk-inspired neon aesthetic with glowing text and border using text-shadow and box-shadow.',
    categoryId: 'special',
    tags: ['neon', 'glow', 'cyberpunk', 'special'],
    jsxCode: `function NeonButton() {
  return (
    <button className="btn-neon">
      EXECUTE
    </button>
  );
}`,
    cssCode: `.btn-neon {
  padding: 0.625rem 1.75rem;
  background: transparent;
  color: #6ee7b7;
  border: 2px solid #6ee7b7;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  cursor: pointer;
  text-transform: uppercase;
  transition: all 0.2s;
  text-shadow: 0 0 8px rgba(110,231,183,0.8);
  box-shadow: 0 0 10px rgba(110,231,183,0.3), inset 0 0 10px rgba(110,231,183,0.05);
}
.btn-neon:hover {
  background: rgba(110,231,183,0.1);
  box-shadow: 0 0 20px rgba(110,231,183,0.6), inset 0 0 20px rgba(110,231,183,0.1);
  text-shadow: 0 0 12px rgba(110,231,183,1);
}`,
  },
  {
    id: 'special-gradient-border',
    name: 'Gradient Border Button',
    description: 'Uses a gradient wrapper div to create a multi-color border effect impossible with border alone.',
    categoryId: 'special',
    tags: ['gradient', 'border', 'special', 'creative'],
    jsxCode: `function GradientBorderButton() {
  return (
    <div className="grad-border-wrap">
      <button className="grad-border-inner">
        Premium Feature
      </button>
    </div>
  );
}`,
    cssCode: `.grad-border-wrap {
  padding: 2px;
  background: linear-gradient(135deg, #6366f1, #ec4899, #f59e0b);
  border-radius: calc(0.5rem + 2px);
  display: inline-block;
}
.grad-border-inner {
  padding: 0.625rem 1.5rem;
  background: #1c1c25;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
.grad-border-inner:hover { background: #22222e; }`,
  },
  {
    id: 'special-magnetic',
    name: 'Click Counter Button',
    description: 'Tracks and displays click count in real time. Demonstrates stateful button patterns.',
    categoryId: 'special',
    tags: ['counter', 'state', 'interactive', 'special'],
    jsxCode: `import { useState } from 'react';

function CounterButton() {
  const [count, setCount] = useState(0);
  return (
    <button className="btn-count" onClick={() => setCount(c => c + 1)}>
      Clicked {count} {count === 1 ? 'time' : 'times'}
    </button>
  );
}`,
    cssCode: `.btn-count {
  padding: 0.625rem 1.5rem;
  background: linear-gradient(135deg, #1c1c25, #22222e);
  color: #e8e8f0;
  border: 1px solid #2e2e3e;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  min-width: 180px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.btn-count:hover { border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99,102,241,0.2); }`,
  },
  {
    id: 'special-social',
    name: 'Social Share Button',
    description: 'Twitter/X style share button with the official X logo SVG. Ready to wire up the Web Share API.',
    categoryId: 'special',
    tags: ['social', 'twitter', 'share', 'brand'],
    jsxCode: `function TwitterButton() {
  return (
    <button className="btn-twitter">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.907-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
      Share on X
    </button>
  );
}`,
    cssCode: `.btn-twitter {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  background: #000;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-twitter:hover { background: #111; box-shadow: 0 0 0 3px rgba(255,255,255,0.15); }`,
  },
];

export function getCategoryById(id: string): ButtonCategory | undefined {
  return CATEGORIES.find(c => c.id === id);
}

export function getComponentsByCategory(categoryId: string): ButtonComponent[] {
  return COMPONENTS.filter(c => c.categoryId === categoryId);
}

export function getComponentById(id: string): ButtonComponent | undefined {
  return COMPONENTS.find(c => c.id === id);
}

export function searchComponents(query: string): ButtonComponent[] {
  const q = query.toLowerCase();
  return COMPONENTS.filter(
    c =>
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.tags.some(t => t.toLowerCase().includes(q))
  );
}
