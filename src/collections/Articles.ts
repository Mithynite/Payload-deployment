import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { CollectionConfig } from "payload";

export const Articles: CollectionConfig = {
    slug: "articles",
    fields:[
        {
            name:"title",
            label:"Titulek",
            type:"text",
            required:true,
        },
        {
            name:"content",
            label:"Obsah",
            type:"richText",
            required:false,
            editor: lexicalEditor({}),
        },
        {
            name:"author",
            label:"Autor",
            type:"relationship",
            relationTo:"users",
            hasMany:false,
            required:true,
        }
    ]
}