import { useState } from 'react';
import { Heart, Download, ArrowRight, Plus, Check } from 'lucide-react';
import styles from '@/components/ui/ButtonDemo.module.css';

type ButtonDemoProps = {
  componentId: string;
};

export default function ButtonDemo({ componentId }: ButtonDemoProps) {
  return (
    <div className={styles.demoArea}>
      <DemoSwitch componentId={componentId} />
    </div>
  );
}

function DemoSwitch({ componentId }: { componentId: string }) {
  switch (componentId) {
    case 'primary-solid': return <PrimarySolidDemo />;
    case 'primary-gradient': return <GradientDemo />;
    case 'primary-pill': return <PillDemo />;
    case 'primary-3d': return <Button3DDemo />;
    case 'secondary-outline': return <OutlineDemo />;
    case 'secondary-ghost': return <GhostDemo />;
    case 'secondary-glass': return <GlassDemo />;
    case 'secondary-link': return <LinkDemo />;
    case 'icon-circle': return <IconCircleDemo />;
    case 'icon-labeled': return <IconLabeledDemo />;
    case 'icon-trailing': return <IconTrailingDemo />;
    case 'icon-floating': return <IconFloatingDemo />;
    case 'animated-ripple': return <RippleDemo />;
    case 'animated-pulse': return <PulseDemo />;
    case 'animated-slide': return <SlideDemo />;
    case 'animated-shake': return <ShakeDemo />;
    case 'state-loading': return <LoadingDemo />;
    case 'state-success': return <SuccessDemo />;
    case 'state-disabled': return <DisabledDemo />;
    case 'state-toggle': return <ToggleDemo />;
    case 'special-neon': return <NeonDemo />;
    case 'special-gradient-border': return <GradientBorderDemo />;
    case 'special-magnetic': return <CountDemo />;
    case 'special-social': return <SocialDemo />;
    default: return <div className={styles.noDemo}>No demo available</div>;
  }
}

function PrimarySolidDemo() {
  return <button className={styles.btnPrimarySolid}>Get Started</button>;
}

function GradientDemo() {
  return <button className={styles.btnGradient}>Explore Now</button>;
}

function PillDemo() {
  return <button className={styles.btnPill}>Subscribe</button>;
}

function Button3DDemo() {
  return <button className={styles.btn3d}>Push Me</button>;
}

function OutlineDemo() {
  return <button className={styles.btnOutline}>Learn More</button>;
}

function GhostDemo() {
  return <button className={styles.btnGhost}>Cancel</button>;
}

function GlassDemo() {
  return <button className={styles.btnGlass}>View Details</button>;
}

function LinkDemo() {
  return <button className={styles.btnLink}>Read Documentation →</button>;
}

function IconCircleDemo() {
  return (
    <button className={styles.btnIconCircle}>
      <Heart size={18} />
    </button>
  );
}

function IconLabeledDemo() {
  return (
    <button className={styles.btnIconLabel}>
      <Download size={16} />
      Download
    </button>
  );
}

function IconTrailingDemo() {
  return (
    <button className={styles.btnIconTrailing}>
      Next Step
      <ArrowRight size={16} />
    </button>
  );
}

function IconFloatingDemo() {
  return (
    <button className={styles.btnFab}>
      <Plus size={22} />
    </button>
  );
}

function RippleDemo() {
  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    const btn = e.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;
    const rect = btn.getBoundingClientRect();
    circle.style.cssText =
      'position:absolute;border-radius:50%;' +
      'width:' + diameter + 'px;' +
      'height:' + diameter + 'px;' +
      'top:' + (e.clientY - rect.top - radius) + 'px;' +
      'left:' + (e.clientX - rect.left - radius) + 'px;' +
      'animation:btnRipple 0.6s linear;' +
      'background:rgba(255,255,255,0.4);pointer-events:none;';
    btn.appendChild(circle);
    circle.addEventListener('animationend', () => circle.remove());
  }
  return (
    <button className={styles.btnRipple} onClick={handleClick}>
      Click Me
    </button>
  );
}

function PulseDemo() {
  return <button className={styles.btnPulse}>Live Now</button>;
}

function SlideDemo() {
  return <button className={styles.btnSlide}>Hover Me</button>;
}

function ShakeDemo() {
  return <button className={styles.btnShake}>🔔 Alert</button>;
}

function LoadingDemo() {
  const [loading, setLoading] = useState(false);
  function handleClick() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }
  return (
    <button
      className={`${styles.btnLoading}${loading ? ' ' + styles.loadingActive : ''}`}
      onClick={handleClick}
      disabled={loading}
    >
      {loading && <span className={styles.spinner} />}
      {loading ? 'Processing...' : 'Submit'}
    </button>
  );
}

function SuccessDemo() {
  const [done, setDone] = useState(false);
  function handleClick() {
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  }
  return (
    <button
      className={`${styles.btnSuccess}${done ? ' ' + styles.successActive : ''}`}
      onClick={handleClick}
    >
      {done && <Check size={16} />}
      {done ? 'Saved!' : 'Save Changes'}
    </button>
  );
}

function DisabledDemo() {
  return (
    <div style={{ display: 'inline-block', cursor: 'not-allowed' }} title="Complete the form to continue">
      <button className={styles.btnDisabled} disabled>
        Continue
      </button>
    </div>
  );
}

function ToggleDemo() {
  const [active, setActive] = useState(false);
  return (
    <button
      className={`${styles.btnToggle}${active ? ' ' + styles.toggleActive : ''}`}
      onClick={() => setActive(!active)}
    >
      {active ? '🔔 Notifications On' : '🔕 Notifications Off'}
    </button>
  );
}

function NeonDemo() {
  return <button className={styles.btnNeon}>EXECUTE</button>;
}

function GradientBorderDemo() {
  return (
    <div className={styles.gradBorderWrap}>
      <button className={styles.gradBorderInner}>Premium Feature</button>
    </div>
  );
}

function CountDemo() {
  const [count, setCount] = useState(0);
  return (
    <button className={styles.btnCount} onClick={() => setCount(c => c + 1)}>
      Clicked {count} {count === 1 ? 'time' : 'times'}
    </button>
  );
}

function SocialDemo() {
  return (
    <button className={styles.btnTwitter}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.907-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
      Share on X
    </button>
  );
}
