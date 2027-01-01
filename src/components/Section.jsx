import React, { useEffect, useState } from 'react'
import thumbnail from "../assets/MaaKaali.png"
import { useParams } from 'react-router'
import { toast } from 'react-toastify'


const Section = () => {
    const [loader, setloader] = useState(true)
const {cat_name, media_type} = useParams()
const [all_content, setContent] = useState([])
  useEffect( ()=>{

    const load_content = async ()=>{
        try{

            const res = await fetch(`/api/category/${cat_name}/${media_type}`)
            const data = await res.json()
            setloader(false)
            setContent(data)
        }
        catch(error){
            toast.error("Content failed to fetch")
            setloader(false)
        }
        finally{
            setloader(false)
        }
    }

    if(cat_name && media_type){
        load_content();
    }

  },[cat_name, media_type])
    

    return (    
        <div className="min-w-0 flex-1">
            <section className="w-full">
                {loader ? <div className="border-t-[#7C2D12] border-2 w-10 h-10 font-semibold absolute md:left-[800px] md:top-[200px] left-48 top-3 rounded-full animate-spin"></div> :

                <div className="relative grid w-full grid-cols-1 gap-4 p-4 pt-10 sm:grid-cols-2 sm:gap-6 md:pt-4 xl:grid-cols-3">
                    
                    {all_content.length > 0 ? 
                   all_content.map((item) => (
                        <div key={item._id} className="card group flex flex-col h-full bg-[#FFFCF5] rounded-xl border border-[#E5D5B5] shadow-[0_4px_15px_rgba(124,45,18,0.08)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(124,45,18,0.15)]">

                            {/* Thumbnail */}
                            <div className="w-full p-4 pb-0">
                                <div className="relative aspect-video w-full rounded-lg overflow-hidden group/thumb">

                                    <img
                                        src={item.thumbnail|| thumbnail}
                                        alt={item.title}
                                        className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover/thumb:scale-110"
                                    />

                                    {/* Dark Overlay */}
                                    <div className="absolute inset-0 bg-black/20 transition-all duration-500 group-hover/thumb:bg-black/50"></div>

                                    {/* Play Icon */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover/thumb:opacity-100">
                                        <div className="h-14 w-14 rounded-full border border-[#D4AF37] bg-[#7C2D12]/80 flex items-center justify-center">
                                            <span className="text-white text-2xl">▶</span>
                                        </div>
                                    </div>

                                    {/* Category */}
                                    <div className="absolute bottom-3 left-3">
                                        <span className="text-xs tracking-widest font-semibold text-white bg-[#7C2D12]/80 px-3 py-1.5 rounded">
                                            {item.categorySlug}
                                        </span>
                                    </div>

                                </div>
                            </div>

                            {/* Description */}
                            <div className="description flex flex-col flex-1 pt-4 px-5 pb-5">

                                <p className="text-[10px] tracking-[2px] font-semibold text-[#A47A32] mb-2">
                                    {item.categorySlug}
                                </p>

                                <p className="title text-xl font-lora font-bold text-[#7C2D12]">
                                    {item.title}
                                </p>

                                {/* Decorative Divider */}
                                <div className="w-12 h-[2px] bg-[#D4AF37] my-3 transition-all duration-300 group-hover:w-20"></div>

                                <p className="subtitle mb-5 font-lora text-sm leading-relaxed text-[#66584B]">
                                    {item.description}
                                </p>

                                {/* Author and Publication */}
                                <div className="mt-auto">
                                    <div className="flex flex-wrap justify-between items-center gap-2 border-t border-[#E5D5B5] pt-3">
                                        <p className="author text-sm font-semibold text-[#7C2D12]">
                                            {item.author}
                                        </p>

                                        <p className="publication text-sm font-semibold text-[#7C2D12]">
                                            {item.isPublished ? "Published by Umesh" : "Published"}
                                        </p>
                                    </div>

                                    {/* Action Button */}
                                    <div className="pt-4">
                                        <a
                                            href={item.videourl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center bg-[#7C2D12] text-[#FFFCF5] text-sm font-medium px-5 py-3 rounded-lg hover:bg-[#A34725] transition-colors duration-300"
                                        >
                                            {item.media.contentType === "video" ? "Watch Full Video" : "Read Document"}
                                            <span className="ml-2">→</span>
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </div>
                    )) : (<p className="text-[#7C2D12] font-semibold absolute p-2">Nothing to display</p>)}
                 
                    

                </div>
                }
            </section>
        </div>
    )
}

export default Section