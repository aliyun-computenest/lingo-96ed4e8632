import React from 'react';

interface HeatPoint {
  x: number;
  y: number;
  value: number;
}

interface HeatmapProps {
  data: HeatPoint[];
}

const Heatmap: React.FC<HeatmapProps> = ({ data }) => {
  // 创建一个模拟的网页区域
  const renderHeatPoints = () => {
    return data.map((point, index) => {
      // 根据value确定颜色强度
      const intensity = Math.min(point.value / 100, 1);
      const size = 20 + point.value / 5; // 根据value调整大小
      
      return (
        <div
          key={index}
          className="absolute rounded-full opacity-70 animate-pulse"
          style={{
            left: `${point.x}%`,
            top: `${point.y}%`,
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: `rgba(59, 130, 246, ${intensity})`,
            transform: 'translate(-50%, -50%)',
            boxShadow: `0 0 ${size/2}px rgba(59, 130, 246, ${intensity * 0.7})`
          }}
        />
      );
    });
  };

  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">用户点击热力图</h2>
      
      <div className="relative bg-gray-100 rounded-lg overflow-hidden border border-gray-200" style={{ height: '400px' }}>
        {/* 模拟网页内容 */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="p-4">
            <div className="h-8 bg-gray-300 rounded mb-4 w-1/3"></div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm p-4">
                  <div className="h-32 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded mb-2 w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
            <div className="h-12 bg-blue-500 rounded w-1/4"></div>
          </div>
        </div>
        
        {/* 热力点 */}
        {renderHeatPoints()}
      </div>
      
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="flex items-center">
          <div className="w-4 h-4 rounded bg-blue-200 mr-2"></div>
          <span className="text-sm text-gray-600">低热度</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 rounded bg-blue-400 mr-2"></div>
          <span className="text-sm text-gray-600">中热度</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 rounded bg-blue-600 mr-2"></div>
          <span className="text-sm text-gray-600">高热度</span>
        </div>
      </div>
    </div>
  );
};

export default Heatmap;