"use client"

import { RichText } from '@payloadcms/richtext-lexical/react'
import { Article, User } from "@/payload-types";

export default function ArticleCard(props:Article){
    const title = props.title
    const content = props.content
    const author : (User | number) = props.author
    
    return(
        <article className="w-[400px] h-[300px] bg-gray-800 rounded-2xl flex flex-col gap-[10px] border-box p-5">
            <header className="flex-1">
                <h2>{title}</h2>
            </header>
            <div className='flex-5'>
                {content ?
                <RichText data={content} className='text-amber-50'/>
                :
                null}
            </div>
            <footer className='flex-1'>
                <span className='text-amber-50'>{typeof author === "object" ? author.username : "Anonym"}</span>
            </footer>
        </article>
    )
}