export const TableSkeleton = ({ rows = 5, columns = 5 }) => {
  return (
    <div className="animate-pulse border border-gray-200 rounded-lg overflow-hidden">
      <div className="bg-gray-200 h-10"></div> 
      <div className="divide-y divide-gray-200">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={rowIndex} className="flex space-x-4 p-4">
            
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div key={colIndex} className="flex-1">
                
                {colIndex === 0 && (
                  <div className="w-6 h-6 rounded-full bg-gray-300 mr-2 inline-block"></div>
                )}
                
                <div className={`h-2 bg-gray-300 rounded ${colIndex === 0 ? 'w-3/4' : 'w-full'}`}></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};