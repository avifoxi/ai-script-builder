import { FunctionBadge } from './FunctionBadge';
import { functionSpecs } from '@/data';

export function FunctionBadgeTest() {
  const handleFunctionChange = (newId: string) => {
    console.log('Function changed to:', newId);
  };

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold mb-6">Function Badge Test</h1>
      
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Test all function badges:</h2>
        
        {functionSpecs.map(spec => (
          <div key={spec.id} className="flex items-center space-x-4">
            <span className="text-sm text-gray-600 w-32">{spec.function_internal_id}:</span>
            <FunctionBadge 
              id={spec.id} 
              onFunctionChange={handleFunctionChange}
            />
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-gray-100 rounded">
        <h3 className="font-semibold mb-2">Instructions:</h3>
        <ul className="text-sm space-y-1">
          <li>• Hover over badges to see tooltips</li>
          <li>• Click badges to open dropdown</li>
          <li>• Select different functions from dropdown</li>
          <li>• Check console for function change logs</li>
        </ul>
      </div>
    </div>
  );
} 