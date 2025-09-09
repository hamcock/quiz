import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';

interface TotalTimeTrackerProps {
    initialTime: number;
    startTime: number;
}

const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    
    if (hours !== '00') {
        return `${hours}:${minutes}:${seconds}`;
    }
    return `${minutes}:${seconds}`;
};

export function TotalTimeTracker({ initialTime, startTime }: TotalTimeTrackerProps) {
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setElapsed(Math.floor((Date.now() - startTime) / 1000));
        }, 1000);
        return () => clearInterval(interval);
    }, [startTime]);

    const totalTime = initialTime + elapsed;

    return (
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Globe className="h-4 w-4" />
            <span>Tempo Total do Simulado:</span>
            <span className="font-mono font-medium text-foreground">{formatTime(totalTime)}</span>
        </div>
    );
}
