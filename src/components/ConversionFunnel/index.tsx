import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface FunnelStep {
  step: string;
  count: number;
  rate: string;
}

interface ConversionFunnelProps {
  data: FunnelStep[];
}

const ConversionFunnel: React.FC<ConversionFunnelProps> = ({ data }) => {
  // 计算最大值用于比例显示
  const maxValue = Math.max(...data.map(item => item.count));
  
  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">转化漏斗分析</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 漏斗图表 */}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={data}
              margin={{ top: 20, right: 30, left: 100, bottom: 5 }}
            >
              <XAxis type="number" domain={[0, maxValue]} hide />
              <YAxis 
                type="category" 
                dataKey="step" 
                tick={{ fill: '#6B7280' }} 
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                formatter={(value) => [`${value} 用户`, '']}
                labelFormatter={(label) => `${label}`}
              />
              <Bar dataKey="count" name="用户数">
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={`rgba(59, 130, 246, ${1 - index * 0.15})`} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        {/* 数据表格 */}
        <div>
          <div className="space-y-4">
            {data.map((step, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{step.step}</h3>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{step.count.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">转化率</p>
                  <p className="text-lg font-semibold text-primary-600">{step.rate}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-gray-900">关键洞察</h4>
            <p className="text-sm text-gray-600 mt-1">
              从浏览商品到加入购物车的转化率较低，建议优化商品展示和购买引导流程。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversionFunnel;