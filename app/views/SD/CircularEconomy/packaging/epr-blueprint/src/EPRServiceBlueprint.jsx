import React, { useState, useEffect } from 'react';
import { X, CheckCircle, ArrowRight, Filter, Eye, EyeOff, Info, Search, ToggleLeft, ToggleRight } from 'lucide-react';
import { allSwimlanes, getGridData, getPhases } from './blueprintContent';

// Helper function to extract tags from text
const extractTags = (text) => {
  const tagPattern = /\[(PREPOPULATE|AUTOMATE|AUTOMATE-PARTIAL|MANUAL)\]/g;
  const tags = [];
  let match;
  
  while ((match = tagPattern.exec(text)) !== null) {
    tags.push(match[1]);
  }
  
  return tags;
};

// Helper function to remove tags from text
const removeTags = (text) => {
  return text.replace(/\[(PREPOPULATE|AUTOMATE|AUTOMATE-PARTIAL|MANUAL)\]/g, '').trim();
};

// Helper function to parse text and separate current vs future content
const parseTextContent = (text) => {
  const cleanText = removeTags(text);
  const futureMatch = cleanText.match(/Future:\s*(.+)/i);
  
  if (futureMatch) {
    const currentText = cleanText.substring(0, cleanText.indexOf('Future:')).trim();
    const futureText = futureMatch[1].trim();
    return { current: currentText, future: futureText };
  }
  
  return { current: cleanText, future: null };
};

// Tag color configuration
const tagColors = {
  'PREPOPULATE': 'bg-blue-100 text-blue-800 border-blue-300',
  'AUTOMATE': 'bg-green-100 text-green-800 border-green-300',
  'AUTOMATE-PARTIAL': 'bg-yellow-100 text-yellow-800 border-yellow-300',
  'MANUAL': 'bg-orange-100 text-orange-800 border-orange-300',
};


const EPRServiceBlueprint = () => {
  const [selectedCell, setSelectedCell] = useState(null);
  const [visibleSwimlanes, setVisibleSwimlanes] = useState(allSwimlanes.map(s => s.id));
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showTagLegend, setShowTagLegend] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewType, setViewType] = useState('toBe'); // 'asIs' or 'toBe'
  
  // Get phases and gridData based on current view type
  const phases = getPhases(viewType);
  const gridData = getGridData(viewType);
  
  // Close selected cell when switching views
  useEffect(() => {
    setSelectedCell(null);
  }, [viewType]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedCell) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCell]);

  const handleCellClick = (phaseId, swimlaneId) => {
    const key = `${phaseId}-${swimlaneId}`;
    if (gridData[key]) {
      setSelectedCell({ ...gridData[key], phaseId, swimlaneId });
    }
  };

  const closeModal = () => {
    setSelectedCell(null);
    setIsFilterOpen(false);
  };

  const toggleSwimlane = (id) => {
    setVisibleSwimlanes(prev => 
      prev.includes(id) ? prev.filter(swimId => swimId !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (visibleSwimlanes.length === allSwimlanes.length) {
      setVisibleSwimlanes([]);
    } else {
      setVisibleSwimlanes(allSwimlanes.map(s => s.id));
    }
  };

  return (
    <div className="flex h-screen w-full bg-gray-100 overflow-hidden font-sans text-gray-900">
      
      {/* Main Content Area */}
      <div className="flex-1 overflow-x-auto overflow-y-auto p-8 relative">
        <div style={{ minWidth: `${250 + (phases.length || 6) * 280}px` }}>
          
            <div className="mb-8">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">EPR Draft Service Blueprint</h1>
                <p className="text-gray-600">Alpha Phase • End-to-End Journey</p>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-2 items-center">
                {/* AS IS / TO BE Toggle */}
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-300 shadow-sm">
                  <span className={`text-xs font-medium ${viewType === 'asIs' ? 'text-gray-900' : 'text-gray-500'}`}>
                    AS IS
                  </span>
                  <button
                    onClick={() => setViewType(viewType === 'asIs' ? 'toBe' : 'asIs')}
                    className="relative w-12 h-6 bg-gray-200 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    aria-label={`Switch to ${viewType === 'asIs' ? 'TO BE' : 'AS IS'} view`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 ${
                        viewType === 'toBe' ? 'translate-x-6 bg-green-500' : 'translate-x-0'
                      }`}
                    />
                  </button>
                  <span className={`text-xs font-medium ${viewType === 'toBe' ? 'text-gray-900' : 'text-gray-500'}`}>
                    TO BE
                  </span>
                </div>
                {/* Tag Legend */}
                <div className="relative">
                  <button 
                    onClick={() => setShowTagLegend(!showTagLegend)}
                    className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-300 shadow-sm hover:bg-gray-50 text-sm font-medium text-gray-700"
                    title="Tag Legend"
                  >
                    <Info size={16} />
                    <span className="hidden sm:inline">Tags</span>
                  </button>
                  
                  {showTagLegend && (
                    <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-200 z-50 p-4">
                      <h3 className="text-sm font-bold text-gray-700 mb-3">Tag Legend</h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border bg-blue-100 text-blue-800 border-blue-300">
                            PREPOPULATE
                          </span>
                          <span className="text-xs text-gray-600">Data pre-filled from external sources</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border bg-green-100 text-green-800 border-green-300">
                            AUTOMATE
                          </span>
                          <span className="text-xs text-gray-600">Fully automated process</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border bg-yellow-100 text-yellow-800 border-yellow-300">
                            AUTOMATE PARTIAL
                          </span>
                          <span className="text-xs text-gray-600">Partially automated</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border bg-orange-100 text-orange-800 border-orange-300">
                            MANUAL
                          </span>
                          <span className="text-xs text-gray-600">Requires manual intervention</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Filter Menu */}
                <div className="relative">
                  <button 
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-300 shadow-sm hover:bg-gray-50 text-sm font-medium text-gray-700"
                  >
                    <Filter size={16} />
                    Filter Views
                  </button>

                  {isFilterOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50 p-2">
                      <div className="flex justify-between items-center px-2 py-1 mb-2 border-b border-gray-100">
                        <span className="text-xs font-bold text-gray-500 uppercase">Swimlanes</span>
                        <button onClick={toggleAll} className="text-xs text-blue-600 hover:text-blue-800">
                          {visibleSwimlanes.length === allSwimlanes.length ? 'Hide All' : 'Show All'}
                        </button>
                      </div>
                      {allSwimlanes.map((lane) => (
                        <button
                          key={lane.id}
                          onClick={() => toggleSwimlane(lane.id)}
                          className="flex items-center w-full px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md"
                        >
                          {visibleSwimlanes.includes(lane.id) ? (
                            <Eye size={16} className="text-blue-600 mr-2" />
                          ) : (
                            <EyeOff size={16} className="text-gray-400 mr-2" />
                          )}
                          <span className={visibleSwimlanes.includes(lane.id) ? 'font-medium' : 'text-gray-500'}>
                            {lane.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Search Bar - Placeholder for future search */}
          {searchQuery && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Search:</strong> {searchQuery} (Search functionality coming soon)
              </p>
            </div>
          )}

          {/* Grid Container */}
          {phases.length === 0 ? (
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center">
              <p className="text-gray-600 mb-2">{viewType === 'asIs' ? 'AS IS' : 'TO BE'} phases not yet defined</p>
              <p className="text-sm text-gray-500">Please add {viewType === 'asIs' ? 'AS IS' : 'TO BE'} phases and gridData to blueprintData.json</p>
            </div>
          ) : Object.keys(gridData).length === 0 ? (
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center">
              <p className="text-gray-600 mb-2">{viewType === 'asIs' ? 'AS IS' : 'TO BE'} gridData not yet defined</p>
              <p className="text-sm text-gray-500">Please add {viewType === 'asIs' ? 'AS IS' : 'TO BE'} gridData to blueprintData.json</p>
            </div>
          ) : (
            <div className="grid gap-4" style={{ gridTemplateColumns: `250px repeat(${phases.length}, minmax(250px, 1fr))` }}>
            
            {/* Header Row (Phases) */}
            <div className="col-start-1"></div> {/* Empty top-left corner */}
            {phases.map((phase) => (
              <div key={phase.id} className="bg-slate-800 text-white p-4 rounded-t-lg shadow-sm border-b-4 border-emerald-400">
                <h3 className="font-bold text-sm uppercase tracking-wider mb-1">{phase.title}</h3>
                <p className="text-xs text-slate-300">{phase.description}</p>
              </div>
            ))}

            {/* Rows (Swimlanes) */}
            {allSwimlanes
              .filter(lane => visibleSwimlanes.includes(lane.id))
              .map((lane) => (
              <React.Fragment key={lane.id}>
                {/* Swimlane Header (Left Column) */}
                <div className={`p-4 rounded-l-lg flex flex-col justify-center shadow-sm border-r-4 ${lane.color} border-slate-300`}>
                  <div className="flex items-center gap-2 mb-1">
                    <lane.icon size={18} className="text-slate-700" />
                    <h3 className="font-bold text-sm text-slate-800">{lane.title}</h3>
                  </div>
                </div>

                {/* Cells for this Swimlane across all Phases */}
                {phases.map((phase) => {
                  const key = `${phase.id}-${lane.id}`;
                  const data = gridData[key];
                  const isMomentOfTruth = lane.id === 'moments';

                  return (
                    <div 
                      key={key}
                      onClick={() => handleCellClick(phase.id, lane.id)}
                      className={`
                        relative p-4 rounded-md shadow-sm border border-gray-200 cursor-pointer transition-all duration-200
                        hover:shadow-md hover:scale-[1.02] hover:border-blue-400 bg-white
                        ${isMomentOfTruth ? 'bg-amber-50 border-amber-200' : ''}
                        ${selectedCell && selectedCell.phaseId === phase.id && selectedCell.swimlaneId === lane.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''}
                      `}
                    >
                      {data ? (
                        <>
                          <div className="flex justify-between items-start mb-2">
                             {data.content && Array.isArray(data.content) && data.content.length > 0 ? (
                               <h4 className="font-semibold text-sm text-slate-900 line-clamp-2">{data.content[0].label || data.title}</h4>
                             ) : (
                               <h4 className="font-semibold text-sm text-slate-900 line-clamp-2">{data.title}</h4>
                             )}
                             {isMomentOfTruth && <CheckCircle size={16} className="text-amber-600 shrink-0" />}
                          </div>
                          {(() => {
                            // Generate succinct high-level summary
                            if (data.summary && data.summary.trim()) {
                              return <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{data.summary}</p>;
                            } else if (data.content && Array.isArray(data.content) && data.content.length > 0) {
                              // Create a brief, high-level summary from content
                              const firstText = data.content[0].text || '';
                              // Extract key action/activity - take first sentence, limit to 80 chars for succinctness
                              let summary = firstText.split('.')[0].trim();
                              if (summary.length > 80) {
                                summary = summary.substring(0, 77) + '...';
                              }
                              
                              return (
                                <>
                                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-1">
                                    {summary}
                                  </p>
                                  {data.content.length > 1 && (
                                    <div className="text-xs text-slate-400 italic mt-1">
                                      +{data.content.length - 1} more {data.content.length === 2 ? 'task' : 'tasks'}
                                    </div>
                                  )}
                                </>
                              );
                            } else {
                              return <p className="text-xs text-slate-400 italic">No summary available</p>;
                            }
                          })()}
                          <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight size={14} className="text-blue-500" />
                          </div>
                        </>
                      ) : (
                        <div className="h-full flex items-center justify-center min-h-[100px]">
                          <span className="text-gray-300 text-xs italic opacity-50">—</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
          )}
        </div>
      </div>

      {/* Side Panel (Drawer) */}
      <div 
        className={`
          fixed inset-y-0 right-0 w-96 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out border-l border-gray-200 z-50
          ${selectedCell ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {selectedCell && (
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="p-6 bg-slate-800 text-white flex justify-between items-start">
              <div className="flex-1">
                <h2 className="text-xl font-bold mb-1">{selectedCell.title}</h2>
                <div className="text-xs text-emerald-400 font-medium uppercase tracking-wide">
                  {getPhases(viewType).find(p => p.id === selectedCell.phaseId)?.title}
                </div>
                <div className="text-xs text-slate-300 mt-1 flex items-center gap-1">
                   {allSwimlanes.find(s => s.id === selectedCell.swimlaneId)?.title}
                </div>
              </div>
              <button 
                onClick={closeModal} 
                className="p-1 hover:bg-slate-700 rounded-full transition-colors flex-shrink-0 ml-2"
                aria-label="Close panel"
                title="Close (ESC)"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 overflow-y-auto bg-gray-50">
              <div className="space-y-6">
                
                {selectedCell.content && selectedCell.content.map((item, idx) => {
                  // Extract tags from both label and text
                  const labelTags = extractTags(item.label);
                  const textTags = extractTags(item.text);
                  const allTags = [...new Set([...labelTags, ...textTags])]; // Remove duplicates
                  const { current, future } = parseTextContent(item.text);
                  
                  return (
                    <div key={idx} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
                      <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                        {removeTags(item.label)}
                      </h5>
                      
                      <div className="space-y-3">
                        {current && (
                          <p className="text-sm text-gray-900 leading-relaxed">
                            {current}
                          </p>
                        )}
                        
                        {future && (
                          <div className="pt-3 border-t border-gray-100">
                            <div className="flex items-start gap-2">
                              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide mt-0.5 flex-shrink-0">
                                Future
                              </span>
                              <p className="text-sm text-gray-700 leading-relaxed italic">
                                {future}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {allTags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                          {allTags.map((tag, tagIdx) => (
                            <span
                              key={tagIdx}
                              className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${tagColors[tag] || 'bg-gray-100 text-gray-800 border-gray-300'}`}
                            >
                              {tag.replace('-', ' ')}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Contextual Icon based on Swimlane */}
                <div className="flex justify-center mt-8 text-gray-300">
                  {(() => {
                    const LaneIcon = allSwimlanes.find(s => s.id === selectedCell.swimlaneId)?.icon;
                    return LaneIcon ? <LaneIcon size={64} opacity={0.1} /> : null;
                  })()}
                </div>

              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-white border-t border-gray-200 text-center text-xs text-gray-400">
              EPR Pragmatic MVP • Alpha Phase
            </div>
          </div>
        )}
      </div>

      {/* Backdrop for mobile */}
      {selectedCell && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-20 z-40 lg:hidden" 
          onClick={closeModal}
          aria-hidden="true"
        ></div>
      )}
      
      {/* Click outside to close filter menu */}
      {isFilterOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsFilterOpen(false)}
          aria-hidden="true"
        ></div>
      )}
      
      {/* Click outside to close tag legend */}
      {showTagLegend && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowTagLegend(false)}
          aria-hidden="true"
        ></div>
      )}

    </div>
  );
};

export default EPRServiceBlueprint;