
import React, { useState } from 'react';
import { RESOURCES } from '../constants';
import { ContentType } from '../types';
import { Play, FileText, Download, Search, Zap, Headphones, Shield } from 'lucide-react';

export const Library: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | ContentType.VIDEO | ContentType.PDF | ContentType.TECHNIQUE>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = RESOURCES.filter(r => {
    const matchesType = filter === 'ALL' || r.type === filter;
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Training Library</h2>
            <p className="text-slate-500 font-medium">All mission data, protocols, and briefings in one secure location.</p>
        </div>
        
        <div className="flex items-center space-x-2 bg-white border border-slate-200 rounded-xl px-4 py-3 w-full md:w-72 shadow-sm focus-within:ring-2 focus-within:ring-orange-500 focus-within:border-transparent transition-all">
            <Search size={20} className="text-slate-400" />
            <input 
                type="text" 
                placeholder="Search protocols..." 
                className="bg-transparent border-none focus:outline-none text-sm w-full font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto pb-2 space-x-1 border-b border-slate-200 scrollbar-hide">
        {[
            { id: 'ALL', label: 'All Access' },
            { id: ContentType.VIDEO, label: 'Briefing Videos' },
            { id: ContentType.PDF, label: 'PDF Protocols' },
            { id: ContentType.TECHNIQUE, label: 'Active Drills' }
        ].map((tab) => (
            <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-6 py-3 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${
                    filter === tab.id
                    ? 'border-orange-500 text-orange-600' 
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
                }`}
            >
                {tab.label}
            </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => (
            <div key={resource.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all hover:-translate-y-1 flex flex-col group relative">
                
                {/* Thumbnail for Video */}
                {resource.type === ContentType.VIDEO && (
                    <div className="relative aspect-video transition-colors cursor-pointer bg-slate-900">
                        <img src={resource.thumbnail} alt={resource.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-50 transition-opacity" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="backdrop-blur-sm p-3 rounded-full group-hover:scale-110 transition-transform shadow-lg bg-orange-500/90 text-white shadow-orange-500/20">
                                <Play size={32} className="fill-current" />
                            </div>
                        </div>
                        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">
                            {resource.duration}
                        </span>
                    </div>
                )}
                
                {/* Icon for PDF */}
                {resource.type === ContentType.PDF && (
                    <div className="aspect-[3/1] bg-slate-50 flex items-center justify-center border-b border-slate-100 group-hover:bg-orange-50 transition-colors">
                         <FileText size={40} className="text-slate-400 group-hover:text-orange-500 transition-colors" />
                    </div>
                )}

                {/* Icon for Technique */}
                {resource.type === ContentType.TECHNIQUE && (
                    <div className="aspect-[3/1] bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border-b border-slate-100 relative overflow-hidden">
                         <div className="absolute inset-0 bg-orange-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                         {resource.tags.includes('Audio') ? (
                             <Headphones size={40} className="text-orange-400" />
                         ) : (
                             <Zap size={40} className="text-orange-400" />
                         )}
                    </div>
                )}

                <div className="p-5 flex-1 flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-3">
                        {resource.tags.map(tag => (
                            <span key={tag} className="text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded-sm bg-slate-100 text-slate-600">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2 line-clamp-2 leading-tight flex items-start gap-2">
                        {resource.title}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-3 mb-4 flex-1 leading-relaxed">
                        {resource.description}
                    </p>
                    
                    {resource.type === ContentType.PDF && (
                         <button className="mt-auto w-full flex items-center justify-center px-4 py-3 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-orange-200 hover:text-orange-700 transition-colors">
                            <Download size={16} className="mr-2" /> Access Protocol
                         </button>
                    )}
                    {resource.type === ContentType.VIDEO && (
                         <button className="mt-auto w-full px-4 py-3 rounded-lg text-sm font-bold transition-colors shadow-md bg-slate-900 text-white hover:bg-orange-600 shadow-slate-200">
                            Start Briefing
                         </button>
                    )}
                    {resource.type === ContentType.TECHNIQUE && (
                         <button className="mt-auto w-full px-4 py-3 bg-orange-100 text-orange-700 rounded-lg text-sm font-bold hover:bg-orange-200 transition-colors">
                            Initialize Drill
                         </button>
                    )}
                </div>
            </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-2xl">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4">
                <Search className="text-slate-400" size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Classified info not found</h3>
            <p className="text-slate-500">Try adjusting your clearance filters.</p>
        </div>
      )}
    </div>
  );
};
