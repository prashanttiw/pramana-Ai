"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Calendar, Tag, FileText } from "lucide-react"
import Link from 'next/link'

interface SearchResult {
    id: string
    title: string
    department: string
    date: string
    category: string
    snippet: string
    relevance: string
}

export default function SearchPage() {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState<SearchResult[]>([])
    const [isSearching, setIsSearching] = useState(false)

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSearching(true)

        // Simulate API Search
        await new Promise(r => setTimeout(r, 600))

        // Mock Results
        setResults([
            {
                id: '1',
                title: 'Circular No. 23 - Examination Schedule',
                department: 'Examination',
                date: '2024-10-12',
                category: 'Notice',
                snippet: '...the semester examinations were scheduled to begin from <b>November 15th</b>. All students are requested to submit...',
                relevance: '98%'
            },
            {
                id: '2',
                title: 'Holiday Declaration - Diwali',
                department: 'Administration',
                date: '2024-10-28',
                category: 'Circular',
                snippet: '...in view of the Deepawali festival, the university will remain closed from <b>Oct 30</b> to Nov 2...',
                relevance: '95%'
            }
        ])

        setIsSearching(false)
    }

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
                <h1 className="text-3xl font-bold tracking-tight">Search Archive</h1>
                <p className="text-muted-foreground w-full max-w-lg">
                    Find circulars, notices, and records instantly.
                </p>

                <form onSubmit={handleSearch} className="flex w-full max-w-2xl gap-2 mt-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search by keyword, ref number, or content..."
                            className="pl-9 h-10"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                    <Button type="submit" disabled={isSearching}>
                        {isSearching ? 'Searching...' : 'Search'}
                    </Button>
                </form>
            </div>

            <div className="space-y-4">
                {results.map((result) => (
                    <Link href={`/document/${result.id}`} key={result.id} className="block group">
                        <Card className="hover:border-primary/50 transition-colors">
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-lg group-hover:text-primary transition-colors">{result.title}</CardTitle>
                                        <div className="flex items-center gap-2 mt-1">
                                            <Badge variant="secondary" className="text-xs font-normal">
                                                {result.department}
                                            </Badge>
                                            <span className="text-xs text-muted-foreground flex items-center">
                                                <Calendar className="h-3 w-3 mr-1" />
                                                {result.date}
                                            </span>
                                        </div>
                                    </div>
                                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                                        {result.category}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: result.snippet }} />
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
