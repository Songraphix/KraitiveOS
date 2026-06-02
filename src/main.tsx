import {StrictMode, Component, ErrorInfo, ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// 1. Define safe Error Boundary in typescript to catch any react render failures
interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught application error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{ 
          padding: '24px', 
          color: '#f8fafc', 
          backgroundColor: '#0b0f19', 
          minHeight: '100vh', 
          fontFamily: 'system-ui, -apple-system, sans-serif',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center'
        }}>
          <div style={{
            maxWidth: '600px',
            background: '#111827',
            padding: '40px',
            borderRadius: '24px',
            border: '1px solid rgba(148, 163, 184, 0.12)',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚙️</div>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px', color: '#3b82f6' }}>
              Application Launch Delay
            </h2>
            <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '20px', lineHeight: '1.5' }}>
              KraitiveOS encountered a local setup variance or restricted sandbox attribute (like blocked localStorage context) during the boot process.
            </p>
            <div style={{ 
              textAlign: 'left', 
              background: '#030712', 
              padding: '16px', 
              borderRadius: '12px', 
              fontSize: '12px', 
              fontFamily: '"JetBrains Mono", monospace',
              color: '#ef4444',
              overflowX: 'auto',
              marginBottom: '24px',
              border: '1px solid rgba(239, 68, 68, 0.2)'
            }}>
              <strong>Error Trace:</strong> {this.state.error?.toString()}
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button 
                onClick={() => {
                  try {
                    localStorage.clear();
                  } catch (err) {}
                  window.location.reload();
                }}
                style={{ 
                  padding: '10px 20px', 
                  backgroundColor: '#3b82f6', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '12px', 
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: 'pointer' 
                }}
              >
                Reset Storage & Reload
              </button>
              <button 
                onClick={() => window.location.reload()}
                style={{ 
                  padding: '10px 20px', 
                  backgroundColor: '#374151', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '12px', 
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: 'pointer' 
                }}
              >
                Soft Retry
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}

// 2. Setup a global top-level listener for any unhandled JS/promise errors happening prior to react mount
window.addEventListener('error', (event) => {
  const rootEl = document.getElementById('root');
  if (rootEl && rootEl.innerHTML === '') {
    rootEl.innerHTML = `
      <div style="padding: 24px; color: #f8fafc; backgroundColor: #0b0f19; min-height: 100vh; font-family: system-ui, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <div style="max-width: 600px; background: #111827; padding: 40px; border-radius: 24px; border: 1px solid rgba(148, 163, 184, 0.12); text-align: center;">
          <div style="font-size: 48px; margin-bottom: 16px;">🚨</div>
          <h2 style="font-size: 20px; font-weight: bold; margin-bottom: 8px; color: #ef4444;">Script Load Mismatch</h2>
          <p style="font-size: 13px; color: #94a3b8; margin-bottom: 20px;">The application could not finish mounting correctly due to an early startup exception.</p>
          <div style="text-align: left; background: #030712; padding: 16px; border-radius: 12px; font-size: 12px; font-family: monospace; color: #f43f5e; margin-bottom: 24px;">
            ${event.message} at ${event.filename}:${event.lineno}
          </div>
          <button onclick="localStorage.clear(); location.reload();" style="padding: 10px 20px; background-color: #3b82f6; color: white; border: none; border-radius: 12px; font-size: 13px; font-weight: 600; cursor: pointer;">
            Clear Local Cache & Force Restart
          </button>
        </div>
      </div>
    `;
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

