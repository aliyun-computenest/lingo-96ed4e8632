import React from 'react';
import { ArrowRight } from 'lucide-react';

interface BehaviorPathItem {
  id: number;
  userId: string;
  page: string;
  time: string;
  duration: number;
}

interface BehaviorPathProps {
  data: BehaviorPathItem[];
}

const BehaviorPath: React.FC<BehaviorPathProps> = ({ data }) => {
  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">用户行为轨迹</h2>
      
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={item.id} className="flex items-center">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-primary-800 font-medium">{index + 1}</span>
            </div>
            
            <div className="ml-4 flex-grow">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-900">{item.page}</h3>
                <span className="text-sm text-gray-500">{item.time}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                停留时间: {item.duration}秒
              </p>
            </div>
            
            {index < data.length - 1 && (
              <div className="ml-4">
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">用户ID: {data[0]?.userId}</span>
          <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">
            查看详细路径
          </button>
        </div>
      </div>
    </div>
  );
};

export default BehaviorPath;