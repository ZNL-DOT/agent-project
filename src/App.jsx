export default function PhysicsExperimentAgentDemo() {
  const experiments = [
    {
      name: "声速测量实验",
      status: "已完成",
      time: "2分31秒",
    },
    {
      name: "分光计实验",
      status: "分析中",
      time: "1分12秒",
    },
    {
      name: "液晶电光特性实验",
      status: "待生成",
      time: "--",
    },
  ];

  const workflow = [
    "上传实验数据",
    "AI识别实验类型",
    "自动处理数据",
    "误差分析与作图",
    "生成实验报告",
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-gradient-to-r from-black to-gray-800 rounded-3xl shadow-2xl p-10 text-white">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h1 className="text-5xl font-bold leading-tight">
                AI实验报告生成Agent
              </h1>
              <p className="mt-5 text-lg text-gray-200 max-w-2xl leading-8">
                基于多Agent协作的大学物理实验报告自动生成平台，支持实验识别、数据处理、误差分析、自动作图与Word/PDF导出。
              </p>

              <div className="flex gap-4 mt-8">
                <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
                  上传实验数据
                </button>

                <button className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-black transition">
                  查看Demo
                </button>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-3xl p-6 w-full lg:w-[360px] border border-white/20">
              <h3 className="text-2xl font-bold mb-5">运行状态</h3>

              <div className="space-y-4">
                <div className="bg-black/20 rounded-2xl p-4">
                  <p className="text-gray-300 text-sm">今日生成报告</p>
                  <h2 className="text-4xl font-bold mt-2">248</h2>
                </div>

                <div className="bg-black/20 rounded-2xl p-4">
                  <p className="text-gray-300 text-sm">平均耗时</p>
                  <h2 className="text-4xl font-bold mt-2">2.4min</h2>
                </div>

                <div className="bg-black/20 rounded-2xl p-4">
                  <p className="text-gray-300 text-sm">Token消耗</p>
                  <h2 className="text-4xl font-bold mt-2">52万</h2>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {[
            ["支持实验类型", "18+"],
            ["自动生成图像", "96%"],
            ["实验通过率", "92%"],
            ["报告生成速度", "提升90%"],
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-6"
            >
              <p className="text-gray-500">{item[0]}</p>
              <h2 className="text-4xl font-bold mt-3">{item[1]}</h2>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl shadow-lg p-6 lg:col-span-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">实验任务</h2>
              <span className="text-gray-500 text-sm">实时同步</span>
            </div>

            <div className="space-y-4">
              {experiments.map((item, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl p-5 hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        item.status === "已完成"
                          ? "bg-green-100 text-green-700"
                          : item.status === "分析中"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-3 text-gray-600 text-sm">
                    AI处理时间：{item.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">AI实验分析结果</h2>

              <button className="bg-black text-white px-5 py-2 rounded-xl hover:scale-105 transition">
                导出Word
              </button>
            </div>

            <div className="bg-gray-100 rounded-3xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-5 border border-gray-200">
                  <h3 className="font-bold text-lg mb-4">实验数据分析</h3>

                  <div className="space-y-3 text-gray-700 leading-7">
                    <p>• 自动识别实验测量数据</p>
                    <p>• 自动计算平均值与标准差</p>
                    <p>• 自动完成逐差法处理</p>
                    <p>• 自动进行线性拟合</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-gray-200">
                  <h3 className="font-bold text-lg mb-4">AI结论生成</h3>

                  <p className="text-gray-700 leading-8">
                    本次声速测量实验中，系统根据实验数据自动完成误差分析与图像拟合，最终测得声速为
                    343.2m/s，相对误差为0.8%，实验结果与理论值基本一致。
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-gray-100 rounded-2xl p-5">
                <h3 className="font-bold text-lg mb-3">支持导出</h3>
                <div className="flex gap-3 flex-wrap">
                  <span className="bg-white px-4 py-2 rounded-xl border">
                    Word报告
                  </span>
                  <span className="bg-white px-4 py-2 rounded-xl border">
                    PDF文件
                  </span>
                  <span className="bg-white px-4 py-2 rounded-xl border">
                    实验图像
                  </span>
                </div>
              </div>

              <div className="bg-gray-100 rounded-2xl p-5">
                <h3 className="font-bold text-lg mb-3">Agent协作</h3>
                <div className="space-y-2 text-gray-700">
                  <p>• 实验识别Agent</p>
                  <p>• 数据处理Agent</p>
                  <p>• 作图分析Agent</p>
                  <p>• 报告生成Agent</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Agent Workflow</h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {workflow.map((step, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-2xl p-6 text-center"
              >
                <div className="text-4xl font-bold mb-3">{index + 1}</div>
                <div className="font-medium">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
