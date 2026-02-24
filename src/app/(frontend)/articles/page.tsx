import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import ArticleCard from '@/app/lib/components/articles/article'

export default async function ArticlesPage() {
    const headers = await getHeaders()
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })
    
    const articles = await payload.find({
        collection:"articles",
        depth:2,
        limit:10,
    })
    
    return(
        <section className="min-w-screen min-h-screen flex flex-col gap-5 border-box p-5">
            <div>
                <h1>Articles</h1>
            </div>
            <div className='flex gap-6 flex-wrap'>
                {(articles.docs.length > 0) ? articles.docs.map((article, index) => {
                    return(
                    <ArticleCard
                        key={article.id+index+article.title}
                        {...article}
                    />)
                }) :
                    <span className='text-6xl'>Nebyly nalezeny žádné články.</span>
                }
            </div>
        </section>
    )
}