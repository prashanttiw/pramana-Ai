"use client"

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Upload, X, FileText, CheckCircle, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface FileStatus {
    file: File
    status: 'PENDING' | 'UPLOADING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
    progress: number
}

export default function UploadPage() {
    const [files, setFiles] = useState<FileStatus[]>([])

    const onDrop = useCallback((acceptedFiles: File[]) => {
        setFiles(prev => [
            ...prev,
            ...acceptedFiles.map(file => ({ file, status: 'PENDING' as const, progress: 0 }))
        ])
    }, [])

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf']
        }
    })

    const uploadFiles = async () => {
        // Mock upload logic for UI Prototype
        const newFiles = [...files]

        for (let i = 0; i < newFiles.length; i++) {
            if (newFiles[i].status === 'PENDING') {
                newFiles[i].status = 'UPLOADING'
                setFiles([...newFiles])

                // Simulate Upload
                await new Promise(r => setTimeout(r, 1000))
                newFiles[i].status = 'PROCESSING'
                newFiles[i].progress = 50
                setFiles([...newFiles])

                // Simulate Processing
                await new Promise(r => setTimeout(r, 1500))
                newFiles[i].status = 'COMPLETED'
                newFiles[i].progress = 100
                setFiles([...newFiles])
            }
        }
    }

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Bulk Upload</h1>
                <p className="text-muted-foreground"> digitization and metadata extraction.</p>
            </div>

            <Card>
                <CardContent className="pt-6">
                    <div
                        {...getRootProps()}
                        className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"
                            }`}
                    >
                        <input {...getInputProps()} />
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                                <Upload className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-lg font-semibold">Drop scans here or click to upload</h3>
                            <p className="text-sm text-muted-foreground">Calculus, Notices, Circulars (PDF only)</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {files.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex justify-between items-center">
                            <span>Upload Queue</span>
                            <Button onClick={uploadFiles} disabled={files.every(f => f.status === 'COMPLETED')}>
                                Start Processing
                            </Button>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>File Name</TableHead>
                                    <TableHead>Size</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {files.map((fileStatus, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-medium flex items-center gap-2">
                                            <FileText className="h-4 w-4 text-muted-foreground" />
                                            {fileStatus.file.name}
                                        </TableCell>
                                        <TableCell>{(fileStatus.file.size / 1024 / 1024).toFixed(2)} MB</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                {fileStatus.status === 'PENDING' && <Badge variant="outline">Pending</Badge>}
                                                {fileStatus.status === 'UPLOADING' && <Badge variant="secondary"><Loader2 className="h-3 w-3 mr-1 animate-spin" /> Uploading</Badge>}
                                                {fileStatus.status === 'PROCESSING' && <Badge className="bg-amber-500 hover:bg-amber-600"><Loader2 className="h-3 w-3 mr-1 animate-spin" /> Sanskriti...</Badge>}
                                                {fileStatus.status === 'COMPLETED' && <Badge className="bg-green-600 hover:bg-green-700"><CheckCircle className="h-3 w-3 mr-1" /> Indexed</Badge>}
                                            </div>
                                            {(fileStatus.status === 'UPLOADING' || fileStatus.status === 'PROCESSING') && (
                                                <Progress value={fileStatus.progress} className="h-1 mt-2 w-24" />
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => {
                                                setFiles(prev => prev.filter((_, i) => i !== index))
                                            }}>
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
