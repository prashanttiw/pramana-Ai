"use client"

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Save, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Loader2 } from "lucide-react"

// Configure PDF Worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function DocumentViewerPage() {
    const { id } = useParams()
    const [numPages, setNumPages] = useState<number>(0)
    const [pageNumber, setPageNumber] = useState(1)
    const [scale, setScale] = useState(1.0)
    const [loading, setLoading] = useState(true)

    // Form State
    const [metadata, setMetadata] = useState({
        vibhaga: '',
        anubandha: '',
        shreni: '',
        kala: '',
        summary: ''
    })

    // Mock Fetch
    useEffect(() => {
        // Simulate fetching document metadata
        setTimeout(() => {
            setMetadata({
                vibhaga: 'Department of Examination',
                anubandha: 'REF-2024-10-12-001',
                shreni: 'Notice',
                kala: '2024-10-12',
                summary: 'Circular regarding the rescheduling of semester examinations due to festivals.'
            })
            setLoading(false)
        }, 1000)
    }, [id])

    function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
        setNumPages(numPages)
        setLoading(false)
    }

    const handleSave = () => {
        // Logic to save metadata
        alert("Metadata Saved!")
    }

    return (
        <div className="h-[calc(100vh-8rem)] flex gap-6">
            {/* Left: PDF Viewer */}
            <div className="flex-1 bg-slate-100 rounded-lg border flex flex-col relative overflow-hidden">
                <div className="bg-white border-b p-2 flex justify-between items-center z-10 shadow-sm">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setPageNumber(p => Math.max(1, p - 1))} disabled={pageNumber <= 1}>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="text-sm">Page {pageNumber} of {numPages}</span>
                        <Button variant="ghost" size="icon" onClick={() => setPageNumber(p => Math.min(numPages, p + 1))} disabled={pageNumber >= numPages}>
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setScale(s => Math.max(0.5, s - 0.1))}>
                            <ZoomOut className="h-4 w-4" />
                        </Button>
                        <span className="text-sm">{Math.round(scale * 100)}%</span>
                        <Button variant="ghost" size="icon" onClick={() => setScale(s => Math.min(2.0, s + 0.1))}>
                            <ZoomIn className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                <div className="flex-1 overflow-auto flex justify-center p-4">
                    <Document
                        file="/sample.pdf" // Mock file. In real app: use get_file_url(id)
                        onLoadSuccess={onDocumentLoadSuccess}
                        loading={<div className="flex items-center justify-center h-full"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>}
                    >
                        <Page pageNumber={pageNumber} scale={scale} renderTextLayer={true} renderAnnotationLayer={true} className="shadow-lg" />
                    </Document>
                </div>
            </div>

            {/* Right: Metadata Form */}
            <Card className="w-1/3 flex flex-col h-full">
                <CardHeader>
                    <CardTitle>Metadata Extraction</CardTitle>
                    <div className="flex items-center gap-2">
                        <span className="flex h-2 w-2 rounded-full bg-green-500" />
                        <span className="text-xs text-muted-foreground">AI Extracted</span>
                    </div>
                </CardHeader>
                <Separator />
                <CardContent className="flex-1 overflow-y-auto pt-6 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="vibhaga">Vihbhāga (Department)</Label>
                        <Input
                            id="vibhaga"
                            value={metadata.vibhaga}
                            onChange={e => setMetadata({ ...metadata, vibhaga: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="anubandha">Anubāndha (Ref No)</Label>
                        <Input
                            id="anubandha"
                            value={metadata.anubandha}
                            onChange={e => setMetadata({ ...metadata, anubandha: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="shreni">Shreni (Category)</Label>
                        <Input
                            id="shreni"
                            value={metadata.shreni}
                            onChange={e => setMetadata({ ...metadata, shreni: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="kala">Kala (Date)</Label>
                        <Input
                            id="kala"
                            type="date"
                            value={metadata.kala}
                            onChange={e => setMetadata({ ...metadata, kala: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="summary">Subject Summary</Label>
                        <Textarea
                            id="summary"
                            className="min-h-[150px]"
                            value={metadata.summary}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setMetadata({ ...metadata, summary: e.target.value })}
                        />
                    </div>
                </CardContent>
                <CardFooter className="border-t pt-4">
                    <Button className="w-full" onClick={handleSave}>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}
