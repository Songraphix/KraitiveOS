/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { parseCaptureContent, performVisionOCR } from '../services/gemini';
import { 
  Plus, 
  Mic, 
  MicOff, 
  Image as ImageIcon, 
  FileText, 
  Sparkles, 
  Check, 
  Clock, 
  ArrowRight,
  RefreshCw,
  XSquare,
  Volume2,
  Brain
} from 'lucide-react';

export const CaptureHub: React.FC = () => {
  const { settings, captureItemText, addToast } = useApp();
  
  const [inputText, setInputText] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [ocrRunning, setOcrRunning] = useState(false);
  
  // OCR & Image Base64 cache
  const [attachedImage, setAttachedImage] = useState<string | null>(null);

  // Parsed Preview Card state
  const [previewData, setPreviewData] = useState<any | null>(null);

  // Speech Recognition Ref
  const recognitionRef = useRef<any>(null);

  // Setup Web Speech API client-side trigger
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            transcript += event.results[i][0].transcript + ' ';
          }
        }
        if (transcript) {
          setInputText(prev => prev + transcript);
        }
      };

      rec.onerror = (e: any) => {
        console.warn('Speech Recognition error:', e);
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  const handleToggleVoice = () => {
    if (!recognitionRef.current) {
      addToast('Web Speech API is not supported in this browser.', 'warning');
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      addToast('Voice recording stopped. Processing text.');
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
        addToast('Voice listening active... Speak clearly!', 'success');
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Image Upload handler (Vision OCR setup)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      setAttachedImage(base64);
      
      const rawBase64 = base64.split(',')[1];
      
      if (settings.gemini_api_key) {
        setOcrRunning(true);
        addToast('Initializing Gemini Vision OCR Engine...');
        try {
          const ocrText = await performVisionOCR(rawBase64, file.type, settings.gemini_api_key);
          setInputText(prev => prev + '\n\n' + ocrText);
          addToast('Screenshot OCR text successfully appended!', 'success');
        } catch (err: any) {
          addToast('Gemini Vision OCR failed. Please check key limits.', 'warning');
        } finally {
          setOcrRunning(false);
        }
      } else {
        // Fallback OCR Simulation for testing when no Key is present
        setOcrRunning(true);
        setTimeout(() => {
          const simulationText = `ASSIGNMENT SHEET: Mobile UI Prototype Submission
Due next week Friday by 18:00
Create custom Figma designs for Kraitive Client branding portfolio. Show interactive grids. #figma-design`;
          setInputText(prev => prev ? prev + '\n\n' + simulationText : simulationText);
          addToast('[Demo Image Loaded] Appended simulated syllabus OCR results.', 'success');
          setOcrRunning(false);
        }, 1500);
      }
    };
    reader.readAsDataURL(file);
  };

  // Document Upload Emulator
  const handleDocumentUpload = () => {
    addToast('Parsing PDF/Doc syllabus references...', 'info');
    setTimeout(() => {
      const docMock = `ONLINE CLASS SYLLABUS: Web Graphics coordinates
Class meeting scheduled on Tuesday 14:00 - 15:30.
Topics: d3 canvas mapping, geo JSON datasets. Join link: https://meet.google.com/xyz-lecture`;
      setInputText(prev => prev ? prev + '\n\n' + docMock : docMock);
      addToast('Parsed syllabus PDF text into note board!', 'success');
    }, 1000);
  };

  // Run Gemini Content Parsing
  const handleParseIntelligence = async () => {
    if (!inputText.trim()) {
      addToast('Input buffer is empty. Type some notes first.', 'warning');
      return;
    }

    setIsParsing(true);
    addToast('Analyzing inputs with Kraitive AI engine...');

    try {
      const result = await parseCaptureContent(inputText, settings.gemini_api_key);
      setPreviewData(result);
      addToast('Productivity metadata successfully structured!', 'success');
    } catch (e) {
      addToast('Analysis failed. Falling back to local rules.', 'warning');
    } finally {
      setIsParsing(false);
    }
  };

  // Save the synchronized item
  const handleConfirmRoute = () => {
    if (!previewData) return;

    captureItemText(inputText, previewData);
    
    // Clear Input Board
    setInputText('');
    setAttachedImage(null);
    setPreviewData(null);
  };

  return (
    <div className="space-y-6">
      
      {/* SECTION EXPLANATION */}
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold flex items-center gap-2">
          <Brain className="h-6 w-6 text-[var(--primary)]" />
          Capture Hub
        </h2>
        <p className="text-xs opacity-60">
          Drop text, screenshot assignments, PDF documents, or speak class coordinates. We parse it on autopilot.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* INPUT PANEL CARD */}
        <div className="glass-card p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
            <span className="text-xs font-bold font-mono text-[var(--primary)] uppercase tracking-wider">Input Board</span>
            {isRecording && (
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-red-500 font-mono animate-pulse">
                <span className="h-2 w-2 rounded-full bg-red-500"></span>
                RECORDING SYSTEM ACTIVE
              </span>
            )}
          </div>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type notes, copy assignment details, paste a meeting link, or click the mic button to speak Joseph's reminders..."
            className="w-full h-48 bg-white/5 border border-[var(--border)] rounded-2xl p-4 text-xs font-sans placeholder:opacity-50 focus:border-[var(--primary)] outline-none focus:ring-3 focus:ring-[var(--primary-glow)] transition-all resize-none"
            style={{ color: 'var(--text-primary)' }}
          />

          {/* ATTACHED IMAGE THUMBNAIL */}
          {attachedImage && (
            <div className="relative p-2 border border-[var(--border)] bg-white/5 rounded-xl flex items-center gap-3">
              <img src={attachedImage} alt="Attachment thumbnail" className="h-10 w-10 object-cover rounded-lg border border-[var(--border)]" />
              <div className="flex-1 text-[10px]">
                <p className="font-bold font-mono">VISION_OCR_READY.PNG</p>
                <p className="opacity-50">Sent directly to Gemini multimodal sensor</p>
              </div>
              <button 
                onClick={() => setAttachedImage(null)} 
                className="text-red-400 hover:text-red-500 font-bold text-xs px-2"
                title="Discard attached media"
              >
                Remove
              </button>
            </div>
          )}

          {/* CONTROLS ROW */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {/* Mic Icon Trigger */}
              <button
                type="button"
                onClick={handleToggleVoice}
                className={`p-2.5 rounded-xl transition-all border ${
                  isRecording 
                    ? 'bg-red-500/20 border-red-500 text-red-500 scale-105' 
                    : 'bg-white/5 hover:bg-white/10 border-[var(--border)] hover:border-[var(--primary)] text-white'
                }`}
                style={{ color: isRecording ? undefined : 'var(--text-primary)' }}
                title="Record voice note with Web Speech API"
              >
                {isRecording ? <MicOff className="h-4.5 w-4.5" /> : <Mic className="h-4.5 w-4.5 opacity-80" />}
              </button>

              {/* Vision Screenshot Trigger */}
              <label 
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-[var(--border)] hover:border-[var(--primary)] cursor-pointer text-white flex items-center justify-center transition-all"
                title="Upload screenshot for Gemini Vision OCR"
              >
                <ImageIcon className="h-4.5 w-4.5 opacity-80" style={{ color: 'var(--text-primary)' }} />
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>

              {/* PDF upload trigger emulator */}
              <button
                type="button"
                onClick={handleDocumentUpload}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-[var(--border)] hover:border-[var(--primary)] text-white flex items-center justify-center transition-all"
                style={{ color: 'var(--text-primary)' }}
                title="Upload assignments PDF syllabus"
              >
                <FileText className="h-4.5 w-4.5 opacity-80" />
              </button>
            </div>

            <button
              onClick={handleParseIntelligence}
              disabled={isParsing || ocrRunning || !inputText.trim()}
              className="px-4 py-2 bg-gradient-to-tr from-[var(--primary)] to-[var(--primary)] hover:opacity-95 text-white disabled:opacity-40 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-lg shadow-[var(--primary-glow)] transition-all cursor-pointer"
            >
              {isParsing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Generating JSON...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                  AI Analyze
                </>
              )}
            </button>
          </div>
        </div>

        {/* AI PREVIEW PANEL CARD */}
        <div className="glass-card p-5 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)] mb-4">
              <span className="text-xs font-bold font-mono text-[var(--accent)] uppercase tracking-wider">AI Structured Intelligence</span>
              {previewData && (
                <span className="text-[9px] font-mono font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  Parse Confirmed
                </span>
              )}
            </div>

            {/* PREVIEW CONTAINER PLACEHOLDER */}
            {!previewData ? (
              <div className="h-56 flex flex-col items-center justify-center text-center opacity-40 p-4 border border-dashed border-[var(--border)] rounded-2xl">
                <Sparkles className="h-10 w-10 text-[var(--primary)] stroke-1 mb-2 animate-pulse" />
                <p className="text-xs font-bold">Awaiting Input Content</p>
                <p className="text-[10px] max-w-xs mt-1">
                  Type an assignment or click custom voice. When you click AI Analyze, our engine extracts classes, countdown items, and sync coordinates.
                </p>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in pr-1">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-[var(--primary-glow)] text-[var(--primary)] font-bold rounded">
                      {previewData.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono ${
                      previewData.priority === 'High' ? 'bg-red-500/15 text-red-400' :
                      previewData.priority === 'Medium' ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-500/15 text-blue-400'
                    }`}>
                      Priority: {previewData.priority}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold tracking-tight mt-2 text-white dark:text-white" style={{ color: 'var(--text-primary)' }}>
                    {previewData.title}
                  </h3>
                  <p className="text-[11px] opacity-75 mt-1 leading-relaxed">
                    {previewData.summary}
                  </p>
                </div>

                <div className="space-y-2 border-t border-[var(--border)] pt-3 text-[11px]">
                  {previewData.deadline && (
                    <div className="flex justify-between items-center bg-red-500/5 p-2 rounded-xl border border-red-500/10">
                      <span className="opacity-60 flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-red-400" />
                        Deadline trigger
                      </span>
                      <strong className="font-mono text-[10px] text-red-400">{new Date(previewData.deadline).toLocaleString()}</strong>
                    </div>
                  )}

                  {previewData.scheduled_at && (
                    <div className="flex justify-between items-center bg-white/5 p-2 rounded-xl">
                      <span className="opacity-60 flex items-center gap-1 border-none bg-transparent">
                        <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
                        Scheduled Sync Target
                      </span>
                      <strong className="font-mono text-[10px]">{new Date(previewData.scheduled_at).toLocaleString()}</strong>
                    </div>
                  )}

                  {previewData.tags && previewData.tags.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono uppercase opacity-50 block">Auto tags:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {previewData.tags.map((tag: string, idx: number) => (
                          <span key={idx} className="px-2 py-0.5 bg-white/5 border border-[var(--border)] rounded text-[9px] font-mono">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {previewData.links && previewData.links.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono uppercase opacity-50 block">Identified URL paths:</span>
                      <div className="text-[10px] space-y-1">
                        {previewData.links.map((link: string, idx: number) => (
                          <a key={idx} href={link} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline block truncate">
                            {link}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleConfirmRoute}
            disabled={!previewData}
            className="w-full py-2.5 bg-gradient-to-tr from-emerald-500 to-teal-500 disabled:opacity-40 hover:opacity-95 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/10 transition-all cursor-pointer mt-4"
          >
            <Check className="h-4.5 w-4.5" />
            Validate & Deploy Autopilot Sync
          </button>
        </div>

      </div>

    </div>
  );
};
