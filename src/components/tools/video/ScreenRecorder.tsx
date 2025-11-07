import { useState, useRef } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Video, Square, Download } from 'lucide-react';

export function ScreenRecorder() {
  const [recording, setRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  return (
    <ToolLayout title="Screen Recorder" description="Record your screen" category="video">
      <Card>
        <CardHeader><CardTitle>Screen Recorder</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex gap-2">
              {!recording ? (
                <Button variant="gradient" onClick={startRecording} className="flex-1">
                  <Video className="h-5 w-5 mr-2" /> Start Recording
                </Button>
              ) : (
                <Button variant="outline" onClick={stopRecording} className="flex-1 border-red-500 text-red-500">
                  <Square className="h-5 w-5 mr-2" /> Stop Recording
                </Button>
              )}
            </div>

            {recording && (
              <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-center">
                <p className="text-red-600 dark:text-red-400 font-medium">Recording in progress...</p>
              </div>
            )}

            {recordedUrl && (
              <div className="space-y-4">
                <p className="text-sm font-medium">Recorded Video:</p>
                <video src={recordedUrl} controls className="w-full rounded-lg border" />
                <a href={recordedUrl} download="screen-recording.webm">
                  <Button variant="gradient" className="w-full">
                    <Download className="h-5 w-5 mr-2" /> Download Recording
                  </Button>
                </a>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
