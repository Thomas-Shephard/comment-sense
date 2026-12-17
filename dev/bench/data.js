window.BENCHMARK_DATA = {
  "lastUpdate": 1797514652423,
  "repoUrl": "https://github.com/Thomas-Shephard/comment-sense",
  "entries": {
    "CommentSense Memory Allocations": [
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d056b39bf8530aadf855e6854e9de451c36b6b45",
          "message": "ci: fix gh-pages tracking (#110)",
          "timestamp": "2026-03-15T17:24:48Z",
          "tree_id": "c77c5e251ef478080c0fe7c3e5afcbc17c7cba00",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/d056b39bf8530aadf855e6854e9de451c36b6b45"
        },
        "date": 1773595596694,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4946651,
            "unit": "ns",
            "range": "± 5687965.641843942"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 18906984,
            "unit": "ns",
            "range": "± 21300088.584931415"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5286312,
            "unit": "ns",
            "range": "± 4140077.2211372345"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8330018,
            "unit": "ns",
            "range": "± 13500897.629653482"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53165504,
            "unit": "ns",
            "range": "± 5128648.879471378"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ccd6a13fb8937f305bfb3eed7a3f07fb58283aa0",
          "message": "feat: implement inheritdoc validation (#109)",
          "timestamp": "2026-03-16T18:27:59Z",
          "tree_id": "5ccd637e67da278da3d322f487819878bfea334c",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/ccd6a13fb8937f305bfb3eed7a3f07fb58283aa0"
        },
        "date": 1773685780612,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4970947,
            "unit": "ns",
            "range": "± 7632263.639695618"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 19233520,
            "unit": "ns",
            "range": "± 58965406.61144239"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5436755,
            "unit": "ns",
            "range": "± 4250390.61094563"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8713972,
            "unit": "ns",
            "range": "± 21617187.15524557"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53098696,
            "unit": "ns",
            "range": "± 2874433.9120195983"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "52b8c3b7f54c855311d62ca49a47af3e13c5a0fa",
          "message": "feat: support inherited exception validation (#111)",
          "timestamp": "2026-03-16T21:44:42Z",
          "tree_id": "7cdac7160768790b460f9e29f0928a0451d2c772",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/52b8c3b7f54c855311d62ca49a47af3e13c5a0fa"
        },
        "date": 1773697589724,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4949712,
            "unit": "ns",
            "range": "± 4731001.242485779"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 19678808,
            "unit": "ns",
            "range": "± 26474519.405311394"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5315400,
            "unit": "ns",
            "range": "± 3605427.1329590506"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8271398,
            "unit": "ns",
            "range": "± 16128457.132447047"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53172136,
            "unit": "ns",
            "range": "± 4218369.684652242"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9145025adbb23f1de83c668bffd58551c6d7f6c",
          "message": "feat: enforce property summary style patterns (#112)",
          "timestamp": "2026-03-17T12:51:38Z",
          "tree_id": "63e54ede8ea54430f50096a5afa351798987429f",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/c9145025adbb23f1de83c668bffd58551c6d7f6c"
        },
        "date": 1773752000208,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4957741,
            "unit": "ns",
            "range": "± 6787619.4119532555"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20293456,
            "unit": "ns",
            "range": "± 77064958.42262918"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5270833,
            "unit": "ns",
            "range": "± 4822263.088078098"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8342790,
            "unit": "ns",
            "range": "± 6331312.086855991"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53331408,
            "unit": "ns",
            "range": "± 4569713.154178932"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d01c050423dfcaea7a5ee829bc157db4636df8ae",
          "message": "refactor: improve exception analyzer performance (#113)",
          "timestamp": "2026-03-17T14:59:51Z",
          "tree_id": "091958a28f4c759c88f5ca47da69231b319f217d",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/d01c050423dfcaea7a5ee829bc157db4636df8ae"
        },
        "date": 1773759702163,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4988272,
            "unit": "ns",
            "range": "± 4706866.315210024"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20868952,
            "unit": "ns",
            "range": "± 49494440.049583144"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5446835,
            "unit": "ns",
            "range": "± 4141291.0355012487"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8423294,
            "unit": "ns",
            "range": "± 16786633.15476704"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53537976,
            "unit": "ns",
            "range": "± 5625000.289646605"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "04e1d250e6ecf8eadc623b71f8ef1b0d20315bb9",
          "message": "test: improve testing of new c# features (#114)",
          "timestamp": "2026-03-17T15:36:07Z",
          "tree_id": "806af052f90ef7a742b1040ffcf0951afdf17048",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/04e1d250e6ecf8eadc623b71f8ef1b0d20315bb9"
        },
        "date": 1773761870887,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4967109,
            "unit": "ns",
            "range": "± 8615091.261174012"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20886392,
            "unit": "ns",
            "range": "± 23391799.750626557"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5268259,
            "unit": "ns",
            "range": "± 3094591.6360858036"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8445498,
            "unit": "ns",
            "range": "± 4968328.236158521"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 52954308,
            "unit": "ns",
            "range": "± 5581484.21008424"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "afe40665f323a87088c1c6055d3dc53bac349bf2",
          "message": "feat: improve exception type resolution (#115)",
          "timestamp": "2026-03-17T20:41:19Z",
          "tree_id": "1e49674deccd212e00bce5b899395c0e0d674509",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/afe40665f323a87088c1c6055d3dc53bac349bf2"
        },
        "date": 1773780187208,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4954219,
            "unit": "ns",
            "range": "± 6768947.797430135"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20979856,
            "unit": "ns",
            "range": "± 17513885.129592236"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5327438,
            "unit": "ns",
            "range": "± 5000912.330483758"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8391010,
            "unit": "ns",
            "range": "± 6895269.129400977"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53210224,
            "unit": "ns",
            "range": "± 8482443.282485629"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08e6908517366781314044dd77dade074a9c546e",
          "message": "docs: update documentation (#116)",
          "timestamp": "2026-03-17T21:51:52Z",
          "tree_id": "6f04b13fe9c16a3dbeb307ec9cd6aa90b72c2ec2",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/08e6908517366781314044dd77dade074a9c546e"
        },
        "date": 1773784414286,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4938560,
            "unit": "ns",
            "range": "± 7911229.785348639"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21501240,
            "unit": "ns",
            "range": "± 101763184.9485121"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5277984,
            "unit": "ns",
            "range": "± 3161716.0168675617"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8494160,
            "unit": "ns",
            "range": "± 10226415.339417942"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53326642,
            "unit": "ns",
            "range": "± 4476023.435546616"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bfdbf93c5f9a79abfc68938d86ac61de5f8ce582",
          "message": "chore: mark rules as shipped for v1.0.0 (#118)",
          "timestamp": "2026-03-18T10:57:25Z",
          "tree_id": "9d04b451648df0df669e8d96a6eaa42b65386d1d",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/bfdbf93c5f9a79abfc68938d86ac61de5f8ce582"
        },
        "date": 1773831549002,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4938557,
            "unit": "ns",
            "range": "± 4871034.5318621425"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21091480,
            "unit": "ns",
            "range": "± 32026721.771656472"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5352008,
            "unit": "ns",
            "range": "± 4659918.122659508"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8358762,
            "unit": "ns",
            "range": "± 14840498.54855221"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53060208,
            "unit": "ns",
            "range": "± 4388628.971962099"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "35642c85816faf459d58e7d01befacde81d28b27",
          "message": "chore: Bump coverlet.collector from 8.0.0 to 8.0.1 (#117)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-18T11:00:38Z",
          "tree_id": "da277b81ee361fe43d2f6c60f823a11b8b2b7b0f",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/35642c85816faf459d58e7d01befacde81d28b27"
        },
        "date": 1773831746334,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4974893,
            "unit": "ns",
            "range": "± 3739300.2038308866"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21007464,
            "unit": "ns",
            "range": "± 41159272.27823285"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5278746,
            "unit": "ns",
            "range": "± 4236023.098498301"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8649300,
            "unit": "ns",
            "range": "± 5174995.896202472"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53388034,
            "unit": "ns",
            "range": "± 3172000.270478518"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "abcc1952da0fa08c988e4267f492043f37e4bea8",
          "message": "chore: assign for dependabot notifications (#119)",
          "timestamp": "2026-03-18T17:35:37Z",
          "tree_id": "bee1988565a74abe4172bdf3ef824147311fe428",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/abcc1952da0fa08c988e4267f492043f37e4bea8"
        },
        "date": 1773855442641,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4900222,
            "unit": "ns",
            "range": "± 5302277.253235807"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21009600,
            "unit": "ns",
            "range": "± 87649218.21677361"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5281586,
            "unit": "ns",
            "range": "± 3342598.013614882"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8254794,
            "unit": "ns",
            "range": "± 6765371.888808034"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 52900578,
            "unit": "ns",
            "range": "± 7136023.175960708"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4f76f99364e8347b9816064f1d2306fb79eff9e9",
          "message": "chore: Bump NUnit3TestAdapter from 6.1.0 to 6.2.0 (#121)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-23T07:54:44Z",
          "tree_id": "74940b8e431c54827d40af26d9fc8ffb3b222c47",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/4f76f99364e8347b9816064f1d2306fb79eff9e9"
        },
        "date": 1774252596209,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4966221,
            "unit": "ns",
            "range": "± 8203624.202358844"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21079904,
            "unit": "ns",
            "range": "± 35877901.41701097"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5330902,
            "unit": "ns",
            "range": "± 3741746.337334631"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 9117184,
            "unit": "ns",
            "range": "± 5519864.8714671545"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53403202,
            "unit": "ns",
            "range": "± 4188395.30926987"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e4ed6665ddca86cee10f6714d80b27f07bd8fd4",
          "message": "chore: Bump benchmark-action/github-action-benchmark from 1.21.0 to 1.22.0 (#122)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-31T15:27:59+01:00",
          "tree_id": "b9b33393318e0d4edcc778f1edd97ee1301a882d",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/9e4ed6665ddca86cee10f6714d80b27f07bd8fd4"
        },
        "date": 1774967392720,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4953981,
            "unit": "ns",
            "range": "± 8134549.262255744"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20847960,
            "unit": "ns",
            "range": "± 31900477.463084113"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5260061,
            "unit": "ns",
            "range": "± 3029070.058768763"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8470589,
            "unit": "ns",
            "range": "± 8642189.47730737"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 52992759,
            "unit": "ns",
            "range": "± 3574407.5562096173"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c72e5a10dd09a40a63e5ae3770d0d82ec0701be",
          "message": "chore: Bump coverlet.collector and fix code coverage (#127)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Thomas Shephard <thomas@thomas-shephard.com>",
          "timestamp": "2026-04-25T20:27:41+01:00",
          "tree_id": "70e45ca37615e3658780c88b91380bc24902899a",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/1c72e5a10dd09a40a63e5ae3770d0d82ec0701be"
        },
        "date": 1777145364828,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4983955,
            "unit": "ns",
            "range": "± 7881042.314125535"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21242784,
            "unit": "ns",
            "range": "± 102548207.42068139"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5349653,
            "unit": "ns",
            "range": "± 4624243.177856483"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8417992,
            "unit": "ns",
            "range": "± 11376599.01541581"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53243798,
            "unit": "ns",
            "range": "± 8622046.041768737"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8d2e3c07b664a18936f53f135211e1082d3ef12b",
          "message": "test: add unit test for GhostReferenceAnalyzer regex cache (#129)",
          "timestamp": "2026-04-25T22:37:14+01:00",
          "tree_id": "d7c65fd3e41931a08b3d78682f3f3359aeedfb8b",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/8d2e3c07b664a18936f53f135211e1082d3ef12b"
        },
        "date": 1777153135688,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 4980472,
            "unit": "ns",
            "range": "± 7303710.528165725"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21165448,
            "unit": "ns",
            "range": "± 58503558.727659"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 5305356,
            "unit": "ns",
            "range": "± 4038167.2931087227"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 8102850,
            "unit": "ns",
            "range": "± 21502189.017688323"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 53334538,
            "unit": "ns",
            "range": "± 16136286.449802041"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f64a3a9b3efadd757e4f162b50b9131994288bd7",
          "message": "refactor: move analyzer documentation processing off XElement (#128)",
          "timestamp": "2026-04-26T18:29:00+01:00",
          "tree_id": "9f9930709d86647dfd7273296d9dca0456414825",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/f64a3a9b3efadd757e4f162b50b9131994288bd7"
        },
        "date": 1777224651021,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3608867,
            "unit": "ns",
            "range": "± 10467203.171056014"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21601224,
            "unit": "ns",
            "range": "± 27220039.862923145"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4566948,
            "unit": "ns",
            "range": "± 84972.37354645653"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5849643,
            "unit": "ns",
            "range": "± 28407984.435820248"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30412000,
            "unit": "ns",
            "range": "± 1038711.7884549154"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc2163d1052ea2365e31da1ff41f228d6121248e",
          "message": "chore: Bump nuget/login from 1.1.0 to 1.2.0 (#130)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-27T17:51:40+01:00",
          "tree_id": "c70869ea4945cbb4d5edf8246afb036b7bdf3524",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/fc2163d1052ea2365e31da1ff41f228d6121248e"
        },
        "date": 1777308800358,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3599432,
            "unit": "ns",
            "range": "± 8346511.82371622"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21593208,
            "unit": "ns",
            "range": "± 26635997.6644963"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4655965,
            "unit": "ns",
            "range": "± 4322096.1042059455"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5750828,
            "unit": "ns",
            "range": "± 17028457.621992975"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30490954,
            "unit": "ns",
            "range": "± 8971217.158552565"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4bc058c0a2564237d20f6cce944c644df37c8dd0",
          "message": "chore: Bump Microsoft.NET.Test.Sdk from 18.4.0 to 18.5.1 (#131)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-29T09:44:01+01:00",
          "tree_id": "634d812610850e461f686c37d01c0d572b41b27b",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/4bc058c0a2564237d20f6cce944c644df37c8dd0"
        },
        "date": 1777452342391,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3576128,
            "unit": "ns",
            "range": "± 4899499.838056579"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20785476,
            "unit": "ns",
            "range": "± 29383529.707481164"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4575472,
            "unit": "ns",
            "range": "± 92628.23679901361"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5805551,
            "unit": "ns",
            "range": "± 4929748.273918292"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30401749,
            "unit": "ns",
            "range": "± 2201526.4450501706"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e97da2b9f47240f68a58aa10cc050a5af79434a7",
          "message": "chore: Bump NUnit from 4.5.1 to 4.6.0 (#132)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-04T09:29:16+01:00",
          "tree_id": "9e697129805fa967a3a045bf1772cd5eed69788e",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/e97da2b9f47240f68a58aa10cc050a5af79434a7"
        },
        "date": 1777883471681,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3628581,
            "unit": "ns",
            "range": "± 6212818.465572881"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21442632,
            "unit": "ns",
            "range": "± 37443632.41884868"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4559806,
            "unit": "ns",
            "range": "± 95507.41094851062"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5610811,
            "unit": "ns",
            "range": "± 17669849.36343675"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30418542,
            "unit": "ns",
            "range": "± 4309123.859069648"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "62d35316eec5aa581cdf692b3d95c66e18d7b069",
          "message": "chore: Bump NUnit.Analyzers from 4.12.0 to 4.13.0 (#133)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-04T09:44:12+01:00",
          "tree_id": "5490dca3ad188c82fcddd80da62686de30357267",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/62d35316eec5aa581cdf692b3d95c66e18d7b069"
        },
        "date": 1777884360880,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3555867,
            "unit": "ns",
            "range": "± 7254910.944666266"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21539232,
            "unit": "ns",
            "range": "± 122488642.21350054"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4833537,
            "unit": "ns",
            "range": "± 2214264.088823115"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5657948,
            "unit": "ns",
            "range": "± 5801647.255707694"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30429428,
            "unit": "ns",
            "range": "± 6692362.135018224"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0f80a2f620116f9c96d903bda40836335fdebe2",
          "message": "chore: Bump benchmark-action/github-action-benchmark from 1.22.0 to 1.22.1 (#134)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-07T19:21:51+01:00",
          "tree_id": "5a60448ac50e5bcff71b7f43c50254fe3fd1cc21",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/d0f80a2f620116f9c96d903bda40836335fdebe2"
        },
        "date": 1778178232658,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3660488,
            "unit": "ns",
            "range": "± 3153647.445185662"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21541600,
            "unit": "ns",
            "range": "± 14285382.640433624"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4576822,
            "unit": "ns",
            "range": "± 95895.31163734586"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5811752,
            "unit": "ns",
            "range": "± 6657991.273609379"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30719412,
            "unit": "ns",
            "range": "± 7091947.306283289"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed04024884bcd73305f7eb7a48fc4995f2f73cae",
          "message": "chore: Bump NUnit from 4.6.0 to 4.6.1 (#136)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-19T22:49:08+01:00",
          "tree_id": "a37f81297ffcc6066ad0cdd9171349a2ba7058d3",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/ed04024884bcd73305f7eb7a48fc4995f2f73cae"
        },
        "date": 1779227455597,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3579819,
            "unit": "ns",
            "range": "± 9803395.41691488"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21949848,
            "unit": "ns",
            "range": "± 35281098.20429039"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4670067,
            "unit": "ns",
            "range": "± 3233576.976008045"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5855218,
            "unit": "ns",
            "range": "± 24521961.210470423"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30560618,
            "unit": "ns",
            "range": "± 18879566.00547531"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aafebc74835c023ec2e62124099a3e02b2e209be",
          "message": "chore: Bump Microsoft.NET.Test.Sdk from 18.5.1 to 18.6.0 (#138)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-27T16:19:55+01:00",
          "tree_id": "511ae86c8b1789550d4caa2c65d98012582a8898",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/aafebc74835c023ec2e62124099a3e02b2e209be"
        },
        "date": 1779895311111,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3582171,
            "unit": "ns",
            "range": "± 3917609.9115041867"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21302608,
            "unit": "ns",
            "range": "± 101960708.40375568"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4587881,
            "unit": "ns",
            "range": "± 73469.22232223692"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5391648,
            "unit": "ns",
            "range": "± 21661290.050865028"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30347739,
            "unit": "ns",
            "range": "± 3718771.5349003603"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "12230b9db1c0e41152502938acc283805fdaab1b",
          "message": "chore: Bump NUnit.Analyzers from 4.13.0 to 4.14.0 (#139)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-11T13:18:33+01:00",
          "tree_id": "372f6ecb77ce2c85e6c6fd17faadc022d85d51a5",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/12230b9db1c0e41152502938acc283805fdaab1b"
        },
        "date": 1781180429132,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3519418,
            "unit": "ns",
            "range": "± 3639396.0120060784"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21319656,
            "unit": "ns",
            "range": "± 122984364.83816354"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4602745,
            "unit": "ns",
            "range": "± 33120.93201596089"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5522550,
            "unit": "ns",
            "range": "± 28224276.04690354"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30412578,
            "unit": "ns",
            "range": "± 2468868.8142388784"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f045b48c2303c078528c7767451f86862c441d31",
          "message": "chore: Bump Microsoft.NET.Test.Sdk from 18.6.0 to 18.7.0 (#141)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-03T13:15:09+01:00",
          "tree_id": "b838323f4c9bd348f96492f9bda95bb2ce42494b",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/f045b48c2303c078528c7767451f86862c441d31"
        },
        "date": 1783081008456,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3559512,
            "unit": "ns",
            "range": "± 11359929.323149735"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21432832,
            "unit": "ns",
            "range": "± 68021926.31484096"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4727442,
            "unit": "ns",
            "range": "± 2507259.617877223"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5652076,
            "unit": "ns",
            "range": "± 6951899.810727006"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30451740,
            "unit": "ns",
            "range": "± 3672491.2884113505"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a390a151f14e75e129e3d92e0cf75a46d7ce5a1",
          "message": "chore: Bump actions/checkout from 6 to 7 (#140)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-03T12:18:03Z",
          "tree_id": "f2cc69a49ebf6eec70ce85661376850b4ccc6e3e",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/2a390a151f14e75e129e3d92e0cf75a46d7ce5a1"
        },
        "date": 1783081179469,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3540008,
            "unit": "ns",
            "range": "± 5993732.367101324"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20813316,
            "unit": "ns",
            "range": "± 38755186.356266744"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4591728,
            "unit": "ns",
            "range": "± 295196.090526786"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5585733,
            "unit": "ns",
            "range": "± 6637295.445565929"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30323469,
            "unit": "ns",
            "range": "± 2571754.387521638"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4877203ee13916099a22765ea0fbfb8fd3f3bc45",
          "message": "chore: Bump actions/setup-dotnet from 5 to 6 (#144)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-17T14:27:56+01:00",
          "tree_id": "f2de99714ba7417f8d0eea36b6f56dae0392be9d",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/4877203ee13916099a22765ea0fbfb8fd3f3bc45"
        },
        "date": 1784294986392,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3586589,
            "unit": "ns",
            "range": "± 8673965.871813912"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21349496,
            "unit": "ns",
            "range": "± 24860425.85329969"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4625204,
            "unit": "ns",
            "range": "± 111904.73586772961"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 6353524,
            "unit": "ns",
            "range": "± 13523390.563050859"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30256107,
            "unit": "ns",
            "range": "± 3665411.5483740303"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f746052937f221a2b06beb7d12153b157c3d725d",
          "message": "chore: Bump Microsoft.NET.Test.Sdk from 18.7.0 to 18.8.1 (#143)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-17T13:30:44Z",
          "tree_id": "4429a9483694abd699636282f47f05ff186333eb",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/f746052937f221a2b06beb7d12153b157c3d725d"
        },
        "date": 1784295155801,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3467269,
            "unit": "ns",
            "range": "± 5741196.930584267"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21242872,
            "unit": "ns",
            "range": "± 21871829.2726039"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4569645,
            "unit": "ns",
            "range": "± 143544.6518785552"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5824262,
            "unit": "ns",
            "range": "± 6453102.709418008"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30491051,
            "unit": "ns",
            "range": "± 2345215.7921818844"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60526bb67f36afe267ca9e8eedb6b693fe72f1ed",
          "message": "chore: Bump marocchino/sticky-pull-request-comment from 3.0.4 to 3.0.5 (#142)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-17T15:05:40+01:00",
          "tree_id": "c84613cfb8708512dd67d2b5f5cb3b96e1405f0b",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/60526bb67f36afe267ca9e8eedb6b693fe72f1ed"
        },
        "date": 1784297238935,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3436077,
            "unit": "ns",
            "range": "± 2079598.9542660448"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21593128,
            "unit": "ns",
            "range": "± 69166263.47901553"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4723986,
            "unit": "ns",
            "range": "± 3538803.5700041656"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5626934,
            "unit": "ns",
            "range": "± 12926698.665136237"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30235125,
            "unit": "ns",
            "range": "± 5867307.966633938"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "da31914529c4317cca7800796e0bb3f229136d4b",
          "message": "chore: Bump Microsoft.CodeAnalysis.CSharp Analyzer.Testing and CodeFix.Testing from 1.1.3 to 1.1.4 (#137)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Thomas Shephard <thomas@thomas-shephard.com>",
          "timestamp": "2026-07-19T10:59:00+01:00",
          "tree_id": "ed485f57ca500b299bc94b16078c90e96514a316",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/da31914529c4317cca7800796e0bb3f229136d4b"
        },
        "date": 1784455245231,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3554280,
            "unit": "ns",
            "range": "± 11040861.77333814"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21263232,
            "unit": "ns",
            "range": "± 28939228.690918736"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4654327,
            "unit": "ns",
            "range": "± 3493324.882583534"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5742955,
            "unit": "ns",
            "range": "± 6799709.853783756"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30481554,
            "unit": "ns",
            "range": "± 3703959.857506477"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "123d26f79be072c9bf1b81be5938c30aaa93d81f",
          "message": "refactor: remove unused analyzer guard (#145)",
          "timestamp": "2026-07-19T11:11:48+01:00",
          "tree_id": "3d300bb3a92d38adaaec53a38fbe5b149d8e574b",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/123d26f79be072c9bf1b81be5938c30aaa93d81f"
        },
        "date": 1784456019488,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3600355,
            "unit": "ns",
            "range": "± 6941927.288519896"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21349960,
            "unit": "ns",
            "range": "± 40021589.37823544"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4569474,
            "unit": "ns",
            "range": "± 78891.11623309233"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5754082,
            "unit": "ns",
            "range": "± 5181573.165152613"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30323226,
            "unit": "ns",
            "range": "± 5203849.351406285"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a6b78d222a19de64ca4465f0715d0bc22287c783",
          "message": "test: consolidate XML extension tests (#146)",
          "timestamp": "2026-07-19T11:17:26+01:00",
          "tree_id": "98c221a693e45100fb332e09e8044995ab51e41f",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/a6b78d222a19de64ca4465f0715d0bc22287c783"
        },
        "date": 1784456351761,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3430170,
            "unit": "ns",
            "range": "± 353825.78119164915"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20561452,
            "unit": "ns",
            "range": "± 28476653.713429715"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4583894,
            "unit": "ns",
            "range": "± 241758.32232105496"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5599101,
            "unit": "ns",
            "range": "± 3638280.967662968"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30756528,
            "unit": "ns",
            "range": "± 190282.66122895433"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "029770764bd9819f4099c8f27ba4882ce1f89310",
          "message": "refactor: avoid documentation trivia set allocation (#148)",
          "timestamp": "2026-07-19T11:30:58+01:00",
          "tree_id": "8f441bf5cb4d9f48f2e5027a5dd94efae68cd740",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/029770764bd9819f4099c8f27ba4882ce1f89310"
        },
        "date": 1784457152937,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3479819,
            "unit": "ns",
            "range": "± 8436033.488250962"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21143064,
            "unit": "ns",
            "range": "± 53267038.60001795"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4708644,
            "unit": "ns",
            "range": "± 4215554.063440966"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5763918,
            "unit": "ns",
            "range": "± 10168931.8295996"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30287668,
            "unit": "ns",
            "range": "± 8602127.067219654"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2522b246b4aed33355c5090fb7175cba5b219f20",
          "message": "refactor: avoid LINQ allocation during symbol analysis (#149)",
          "timestamp": "2026-07-19T11:40:09+01:00",
          "tree_id": "ab7612082f9a366dcf2869f623cf3399c77d378f",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/2522b246b4aed33355c5090fb7175cba5b219f20"
        },
        "date": 1784457721476,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3473508,
            "unit": "ns",
            "range": "± 3657500.3993764725"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21203176,
            "unit": "ns",
            "range": "± 49894449.7389081"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4582864,
            "unit": "ns",
            "range": "± 68071.18124430618"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5636028,
            "unit": "ns",
            "range": "± 2737140.931615329"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30470090,
            "unit": "ns",
            "range": "± 4077718.34104487"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ead64d307b40ecba63f535683eedbfd306a2fa1a",
          "message": "refactor: skip unused exception analysis nodes (#150)",
          "timestamp": "2026-07-19T11:53:48+01:00",
          "tree_id": "f90a4cfd14e28b76dc44ca52e019de747db44516",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/ead64d307b40ecba63f535683eedbfd306a2fa1a"
        },
        "date": 1784458550425,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3391501,
            "unit": "ns",
            "range": "± 349119.56115673576"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20636844,
            "unit": "ns",
            "range": "± 15836277.352647172"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4571136,
            "unit": "ns",
            "range": "± 49073.29892244145"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5474051,
            "unit": "ns",
            "range": "± 4368801.589455049"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 30329368,
            "unit": "ns",
            "range": "± 260889.82908445303"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e3cd85d8835ddde0f63942f41c470334d7a6bff",
          "message": "refactor: cache ghost reference matchers per symbol (#151)",
          "timestamp": "2026-07-19T12:04:28+01:00",
          "tree_id": "ace190a7497e45fab49d4288103f2cdf268e3b1c",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/6e3cd85d8835ddde0f63942f41c470334d7a6bff"
        },
        "date": 1784459193709,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3251126,
            "unit": "ns",
            "range": "± 406309.1330488352"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21453456,
            "unit": "ns",
            "range": "± 49140300.31618763"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4554856,
            "unit": "ns",
            "range": "± 92920.49492487349"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5422143,
            "unit": "ns",
            "range": "± 5048393.526533274"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28456069,
            "unit": "ns",
            "range": "± 268928.21936935466"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d080e6f7e3cf46384ea8b86923457db1c4972a7",
          "message": "fix: prefer semantic binding when resolving exception documentation (#158)",
          "timestamp": "2026-09-20T15:23:36+01:00",
          "tree_id": "d171af449ac334d147cedea74ea2e650b070a169",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/1d080e6f7e3cf46384ea8b86923457db1c4972a7"
        },
        "date": 1789914330124,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3282160,
            "unit": "ns",
            "range": "± 4529583.701038933"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21233416,
            "unit": "ns",
            "range": "± 91750145.4963025"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4555915,
            "unit": "ns",
            "range": "± 49214.122805016465"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5371099,
            "unit": "ns",
            "range": "± 24094341.218985446"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28544725,
            "unit": "ns",
            "range": "± 2733493.7597018033"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "562bed903c52c2c47adf9993d19d8cad112acf08",
          "message": "test: validate NuGet package consumption before publishing (#159)",
          "timestamp": "2026-09-20T15:40:48+01:00",
          "tree_id": "5e01e50b58e9b06305f303a4bc12e89bd1fbd82f",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/562bed903c52c2c47adf9993d19d8cad112acf08"
        },
        "date": 1789915355593,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3307211,
            "unit": "ns",
            "range": "± 5904860.358618386"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21244920,
            "unit": "ns",
            "range": "± 25661498.645238567"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4559376,
            "unit": "ns",
            "range": "± 118342.82342794214"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5361592,
            "unit": "ns",
            "range": "± 23205672.318369232"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28517675,
            "unit": "ns",
            "range": "± 2734615.0891290857"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ce1078dde412e94f1c3570b6eab789e6eea68d1",
          "message": "chore: add SDK dependency updates and cooldowns (#160)",
          "timestamp": "2026-09-20T15:46:52+01:00",
          "tree_id": "96a08d5931ac4b3cd4c6a357ba876b2ccfdd0f4a",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/3ce1078dde412e94f1c3570b6eab789e6eea68d1"
        },
        "date": 1789915728902,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3185740,
            "unit": "ns",
            "range": "± 425353.25567210926"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20963300,
            "unit": "ns",
            "range": "± 29258509.572425585"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4582535,
            "unit": "ns",
            "range": "± 56797.01146231151"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5590133,
            "unit": "ns",
            "range": "± 5393636.697811328"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28499204,
            "unit": "ns",
            "range": "± 279410.6726117476"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b0a8283ee9c25ba46d2a6af530096a91dbe7ac0a",
          "message": "chore: normalize JSON line endings (#164)",
          "timestamp": "2026-09-20T16:11:32+01:00",
          "tree_id": "0c54a509451e638ce508a45e4646b897204e2fe9",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/b0a8283ee9c25ba46d2a6af530096a91dbe7ac0a"
        },
        "date": 1789917200618,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3313904,
            "unit": "ns",
            "range": "± 8597211.495958623"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21551368,
            "unit": "ns",
            "range": "± 30310940.90169203"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4558263,
            "unit": "ns",
            "range": "± 103836.89490940842"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5441052,
            "unit": "ns",
            "range": "± 12506522.489575574"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28618763,
            "unit": "ns",
            "range": "± 1325243.5639668116"
          }
        ]
      }
    ],
    "CommentSense Allocations (bytes)": [
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26da5a8587b2f3aec3bda3125017f0254ce373ae",
          "message": "chore: make benchmark alerts advisory and retain reports (#162)",
          "timestamp": "2026-09-20T16:15:54+01:00",
          "tree_id": "3a7790e4086a73ce8ed65a24c748a06ab3f2d3c6",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/26da5a8587b2f3aec3bda3125017f0254ce373ae"
        },
        "date": 1789917449518,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3324875,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21508160,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4698069,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 6078732,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28533370,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8b59e5be209ca39b30268fb7429227f9969366c",
          "message": "chore: enable auto-merge for Dependabot pull requests (#165)",
          "timestamp": "2026-09-20T16:56:27+01:00",
          "tree_id": "0a9555d8a4ba192d4258b7701a05406c7601a443",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/b8b59e5be209ca39b30268fb7429227f9969366c"
        },
        "date": 1789919897837,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3295828,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20895732,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4582614,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5120816,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28368492,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c3973fb65ca02599872674a4836b9d11eb71173",
          "message": "chore: Bump Microsoft.NET.Test.Sdk from 18.8.1 to 18.10.0 (#163)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Thomas Shephard <thomas@thomas-shephard.com>",
          "timestamp": "2026-09-20T16:00:41Z",
          "tree_id": "0acc544bcdf93a861e4fc7cf11ab3a8662456227",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/6c3973fb65ca02599872674a4836b9d11eb71173"
        },
        "date": 1789920142613,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3330312,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21366096,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4659454,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5579756,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28375947,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b93a60a528c91f4c89a8e376b011c0962e92a866",
          "message": "fix: pass cancellation token when resolving exception cref (#166)",
          "timestamp": "2026-09-20T16:03:49Z",
          "tree_id": "6de9e8bf43adac49a2750848fd0a087215392d2c",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/b93a60a528c91f4c89a8e376b011c0962e92a866"
        },
        "date": 1789920343120,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3144737,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20359160,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4561289,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5077582,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28772635,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e9f696ae8d7dbb872cb22b0e1d1c5103dd218f8",
          "message": "chore: publish packages only from releases and skip artifact compression (#167)",
          "timestamp": "2026-09-20T17:08:37+01:00",
          "tree_id": "94ad662421c1c091c1772ebf92b1a36d48d06281",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/0e9f696ae8d7dbb872cb22b0e1d1c5103dd218f8"
        },
        "date": 1789920635479,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3291558,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 20858656,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4591536,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5196469,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28445242,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "705bf055e6f30f4203c142078df79de395f7fa4a",
          "message": "refactor: move ghost reference regex helpers into NameSet (#168)",
          "timestamp": "2026-09-20T16:12:58Z",
          "tree_id": "72775db4b48c2dbc596731e969fe786686d11bb2",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/705bf055e6f30f4203c142078df79de395f7fa4a"
        },
        "date": 1789920883436,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3352645,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21289648,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4556145,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5531280,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28378510,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "682540633acc35a19d8f5b2fafb5d5d7df0cd126",
          "message": "chore: Bump MinVer from 7.0.0 to 8.0.0 (#156)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Thomas Shephard <thomas@thomas-shephard.com>",
          "timestamp": "2026-09-20T16:17:08Z",
          "tree_id": "03c248cc494e4878b62bc27146b8340a38a031a2",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/682540633acc35a19d8f5b2fafb5d5d7df0cd126"
        },
        "date": 1789921138082,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3265173,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21311624,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4555216,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5527142,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28485634,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89a24c901f31dd172a52e8d68a3b961ffe306c5d",
          "message": "chore: migrate NUnit tests to Microsoft.Testing.Platform (#169)",
          "timestamp": "2026-09-20T17:23:03+01:00",
          "tree_id": "c8c4c6284f8b68209f441240fda1cf22fe7f97b7",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/89a24c901f31dd172a52e8d68a3b961ffe306c5d"
        },
        "date": 1789921523410,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3320619,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21501456,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4555210,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5307892,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28448725,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e532bd7c5c4ece9dce3ecab5f400a1cd8ffb38d1",
          "message": "chore: limit PR validation to the latest test framework (#170)",
          "timestamp": "2026-09-20T17:33:43+01:00",
          "tree_id": "6d84d96ce5e8b22575badea815a3c42df2b8df93",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/e532bd7c5c4ece9dce3ecab5f400a1cd8ffb38d1"
        },
        "date": 1789922125916,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3337291,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21249992,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4657113,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5260488,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28422748,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aecb6c0d4e59c6ab702ad7ae76658b5794b9d67d",
          "message": "chore: disable LINQ loop suggestions in src (#171)",
          "timestamp": "2026-09-20T17:43:49+01:00",
          "tree_id": "7583f87628025a0ac0548ff0ab7332396e1e695d",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/aecb6c0d4e59c6ab702ad7ae76658b5794b9d67d"
        },
        "date": 1789922740659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3281797,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21099808,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4570680,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5390552,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28655563,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b46bdd8740f5232ea170661a0f4a8d40d01af45",
          "message": "fix: prevent duplicate summaries in Fix All for shared declarations (#172)",
          "timestamp": "2026-09-20T17:49:02+01:00",
          "tree_id": "7835bca68adc8b8964b039abe08d47ad92271755",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/0b46bdd8740f5232ea170661a0f4a8d40d01af45"
        },
        "date": 1789923048572,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3326819,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21317264,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4557222,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 6006966,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28462200,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd1e88f0e8e90a051ac9a562a18f881543ee95ce",
          "message": "fix: respect inheritdoc scope when checking documentation (#173)",
          "timestamp": "2026-09-20T18:06:13+01:00",
          "tree_id": "707ef60dd660c8c8b9a64d38976adfb79e1ff52d",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/cd1e88f0e8e90a051ac9a562a18f881543ee95ce"
        },
        "date": 1789924078605,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3236312,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21639408,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4545084,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5518904,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28598482,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "99deac93c54b5b0166707205181363b19788110f",
          "message": "fix: detect exceptions from collection expression construction (#174)",
          "timestamp": "2026-09-20T18:52:31+01:00",
          "tree_id": "878b85c5d81b5758ee9a81705fe5b48562b70eb4",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/99deac93c54b5b0166707205181363b19788110f"
        },
        "date": 1789926859955,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3290659,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21613808,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4550995,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5513485,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28743461,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ff9cac38093fd46754cd63acb42515662871a7dd",
          "message": "fix: attribute initializer exceptions to constructors (#175)",
          "timestamp": "2026-09-20T19:43:54+01:00",
          "tree_id": "89c7148673a7c8a316589b43d0717e959add1871",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/ff9cac38093fd46754cd63acb42515662871a7dd"
        },
        "date": 1789929939795,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3241933,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 22267696,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4668439,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5627240,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28389450,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e5c61cc8bc44822316a77b95b90a0d0f61dac2f",
          "message": "docs: clarify conditional suppression behavior (#178)",
          "timestamp": "2026-09-20T20:19:54+01:00",
          "tree_id": "d859a05d692235bf4f44ccfa0e90a811897c9894",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/2e5c61cc8bc44822316a77b95b90a0d0f61dac2f"
        },
        "date": 1789932101723,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3230973,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 22285504,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4691004,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5683912,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28538713,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c58b89e750926efaf7d5b4e451807ddd9ec1f5c9",
          "message": "fix: resolve explicit-interface inheritdoc targets (#179)",
          "timestamp": "2026-09-20T20:26:28+01:00",
          "tree_id": "e2e6c0c85832edf117de0133e1b849a02a37623d",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/c58b89e750926efaf7d5b4e451807ddd9ec1f5c9"
        },
        "date": 1789932505727,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3340284,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21132644,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4684252,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5210080,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28734400,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ff03454b15028a33a3493b66bf395747975060aa",
          "message": "fix: check tag order within each documentation comment (#180)",
          "timestamp": "2026-09-20T20:55:44+01:00",
          "tree_id": "6a734b5cb970455f0cb0b2b15d70a1fbb3489d1b",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/ff03454b15028a33a3493b66bf395747975060aa"
        },
        "date": 1789934253846,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3254640,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21122132,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4674357,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5532605,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28914805,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c01ed41a1af8acda4730f0bca35d783190e590b",
          "message": "fix: validate extension block documentation (#181)",
          "timestamp": "2026-09-20T21:04:24+01:00",
          "tree_id": "26e9f5d35dd3a25952cf27d4b7f311b3221f0083",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/5c01ed41a1af8acda4730f0bca35d783190e590b"
        },
        "date": 1789934767731,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3109577,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject",
            "value": 21637136,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 4709140,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5574755,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28455678,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38b61cfd34858f15560b92baf256885fc89b3f70",
          "message": "fix: validate benchmark workloads (#182)",
          "timestamp": "2026-09-20T21:29:58+01:00",
          "tree_id": "12d23459a5400f56d1274f4237014ee7dafaa4e1",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/38b61cfd34858f15560b92baf256885fc89b3f70"
        },
        "date": 1789936343889,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3159578,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14857148,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 12962661,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 7657070,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3469128,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5528703,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28503527,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4c2d73947234003b8aef0519bc0a355025c2b846",
          "message": "fix: run benchmarks for build configuration changes (#183)",
          "timestamp": "2026-09-20T21:34:37+01:00",
          "tree_id": "8b0154199e8ed338a1c305b4ceb4de6c00f7cd11",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/4c2d73947234003b8aef0519bc0a355025c2b846"
        },
        "date": 1789936615754,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3255437,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 15213816,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 13111141,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 7867226,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3475718,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5918134,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28393550,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7ff62bfbed3b3fcd7c0ead11f95debd8c239f81d",
          "message": "fix: reject invalid configuration values (#184)",
          "timestamp": "2026-09-20T21:40:22+01:00",
          "tree_id": "8f40a809962211ca8e1ac9a2838916da1e8cf19b",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/7ff62bfbed3b3fcd7c0ead11f95debd8c239f81d"
        },
        "date": 1789936959382,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3238288,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 15071952,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 13083842,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 7763814,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3473934,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5510271,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28532871,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "795765a7725e69686f958527eff8e5ced4121524",
          "message": "fix: include global settings in options cache (#185)",
          "timestamp": "2026-09-20T21:46:28+01:00",
          "tree_id": "ef959e4eabcf6cee2a1b4115d61877a15555d91b",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/795765a7725e69686f958527eff8e5ced4121524"
        },
        "date": 1789937322082,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3284224,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 15274176,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 13142640,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 7729725,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3481575,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5369600,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28462462,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "adcf1d5b17f5d86a7e70aee5564b39083a9c6e79",
          "message": "fix: simplify regex caching and use invariant matching (#186)",
          "timestamp": "2026-09-20T21:55:08+01:00",
          "tree_id": "d81c50d0b0efab5334c7181f715d989c5a16d1e1",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/adcf1d5b17f5d86a7e70aee5564b39083a9c6e79"
        },
        "date": 1789937848858,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3226382,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14749188,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 12852542,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 7643309,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3465152,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5349816,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28845480,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f5a280cfcde9cd9e53dd50d5bcf02aefb2512759",
          "message": "refactor: remove unused documentation helpers and simplify synchronization (#188)",
          "timestamp": "2026-09-23T20:50:47+01:00",
          "tree_id": "6f2eb29fdb54e8944eac2bff15df9184afcbafd9",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/f5a280cfcde9cd9e53dd50d5bcf02aefb2512759"
        },
        "date": 1790193202707,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3115024,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14284435,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 12686747,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6925257,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3475364,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5345673,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 29202694,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6381b129a174d5b4544f98cb116e962cb5ccd122",
          "message": "chore: test package compatibility with .NET 10 and 11 SDKs (#190)",
          "timestamp": "2026-10-04T11:18:51+01:00",
          "tree_id": "ebf1bfe6240215dca8d2590c61a8ee2614e00ee2",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/6381b129a174d5b4544f98cb116e962cb5ccd122"
        },
        "date": 1791109276247,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3310669,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 15338128,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 13238800,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 7242184,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3483259,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5646190,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28608942,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "908f4044608fd5e3cde3c3b6e4b1348785f08baa",
          "message": "fix: apply constant exclusions consistently and retain compiler suppression (#191)",
          "timestamp": "2026-10-04T11:37:42+01:00",
          "tree_id": "4b28d3cbc81f11e82aad97712acaedceafbd768b",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/908f4044608fd5e3cde3c3b6e4b1348785f08baa"
        },
        "date": 1791110394243,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3324101,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 15196328,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 12928344,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 7179270,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3481694,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5683166,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28468771,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "daa7d8a19d12dcacf35fa3a2cd008f52df488ea3",
          "message": "chore: refresh documentation and add diagnostic help links (#192)",
          "timestamp": "2026-10-04T11:56:10+01:00",
          "tree_id": "f11ba1afd1b2437d903fcc7dce681e99ce25e13c",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/daa7d8a19d12dcacf35fa3a2cd008f52df488ea3"
        },
        "date": 1791111492482,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3272536,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 15319048,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 13177800,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 7373122,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3497373,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5631306,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28527205,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "022b78d84d71b14305e818f7acdee15dc49abd85",
          "message": "chore: update tests and benchmarks to .NET 11 (#193)",
          "timestamp": "2026-10-04T19:47:13+01:00",
          "tree_id": "11d18ba475290210fba4f48d0c5efa1e08b652bf",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/022b78d84d71b14305e818f7acdee15dc49abd85"
        },
        "date": 1791139878032,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3142692,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14505320,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11220615,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6425328,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3453447,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5515036,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28516675,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ba82a1957f46f892baba0cd4c01c62dd0be7e49",
          "message": "fix: update vulnerable PKCS test dependency (#203)",
          "timestamp": "2026-10-27T21:04:42Z",
          "tree_id": "e7d9d74111e7d1bb703a86eb31cbacc65f6501a0",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/6ba82a1957f46f892baba0cd4c01c62dd0be7e49"
        },
        "date": 1793135314062,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3077030,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 13797980,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11157496,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6379236,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3469592,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5346611,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28364343,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6f04de17388ead4fcfd2fdcc686caac734da616a",
          "message": "chore: update .NET 11 SDK to RC3 (#204)",
          "timestamp": "2026-10-27T21:16:26Z",
          "tree_id": "3042ab925de1d4b274333781ef78c462d7dd3c3c",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/6f04de17388ead4fcfd2fdcc686caac734da616a"
        },
        "date": 1793136029023,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3145668,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14448048,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11245395,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6412208,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3455919,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5455738,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28428325,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "424d3e9f5a68ebe3a9affa7ccc334cd8ab26ea37",
          "message": "chore: manage Roslyn API updates manually (#205)",
          "timestamp": "2026-10-27T21:31:32Z",
          "tree_id": "8306902057d7c9c0d38c1b0449e5787d02a933ed",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/424d3e9f5a68ebe3a9affa7ccc334cd8ab26ea37"
        },
        "date": 1793136930974,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3179993,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 13792967,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11232765,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6386153,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3428965,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5357841,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28432070,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10d41a7d3e8e6dd06523fe93035ec40a5815af67",
          "message": "chore: Bump Microsoft.CodeAnalysis.Analyzers and Microsoft.CodeAnalysis.CSharp (#196)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Thomas Shephard <thomas@thomas-shephard.com>",
          "timestamp": "2026-10-27T21:36:40Z",
          "tree_id": "f1847bb1913d483194e1ce8fa99d5ef380d704fb",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/10d41a7d3e8e6dd06523fe93035ec40a5815af67"
        },
        "date": 1793137221067,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3141868,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 13792941,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11218698,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6438028,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3463257,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5730909,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28387992,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "31ab6ffc43d2a2d8ed93d2b4182f8bf64640db20",
          "message": "feat: add C# 15 compiler coverage and union exception analysis (#207)",
          "timestamp": "2026-10-27T22:11:09Z",
          "tree_id": "866e2b69a3e09323c99aef30aced9f5f54120881",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/31ab6ffc43d2a2d8ed93d2b4182f8bf64640db20"
        },
        "date": 1793139294934,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3230892,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 13891036,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11643906,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6421473,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3459876,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5729052,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28462036,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d5394deb01481ea43c962b9d2ff901175e62b48",
          "message": "fix: track exceptions from union factory conversions (#208)",
          "timestamp": "2026-10-27T22:19:19Z",
          "tree_id": "faef57d6671d9c09d35ccc8637fea9a1e9aee891",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/0d5394deb01481ea43c962b9d2ff901175e62b48"
        },
        "date": 1793139798802,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3229841,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14463696,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11567897,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6430180,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3454024,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5452071,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28467916,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7f0e0f89df2287f2501ece64c82bfd7f139b5840",
          "message": "fix: track exceptions from list pattern members (#209)",
          "timestamp": "2026-10-27T22:52:25Z",
          "tree_id": "85ab6d34f54e179269630cb270e141dcab781476",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/7f0e0f89df2287f2501ece64c82bfd7f139b5840"
        },
        "date": 1793141780560,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3234960,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14612200,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11598087,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6405225,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3454788,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5384560,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28487400,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2ee263f879465d4977fd7d4b7dc98c9cc6f775d",
          "message": "fix: prevent exponential inheritdoc expansion (#210)",
          "timestamp": "2026-11-07T11:01:55Z",
          "tree_id": "8728e8f05ddb7d9082e2a01e2db3b7a66d60d7cd",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/f2ee263f879465d4977fd7d4b7dc98c9cc6f775d"
        },
        "date": 1794049563489,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3244033,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14841184,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11549813,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6455510,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3448175,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5474613,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28540259,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "63e1e13f74436311ce5e888bf53b56b53ee09d9a",
          "message": "fix: reuse repeated cyclic inheritdoc targets (#211)",
          "timestamp": "2026-11-07T11:33:34Z",
          "tree_id": "c6a281d1f645f83a916841ebfa48fe4a2d75c83f",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/63e1e13f74436311ce5e888bf53b56b53ee09d9a"
        },
        "date": 1794051478739,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3226074,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14097325,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11453776,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6379748,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3425625,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5093682,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28890095,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b55488d870acba0ca13746672f55c4a37710f80b",
          "message": "fix: preserve literal text when removing documentation tags (#214)",
          "timestamp": "2026-11-15T09:27:45Z",
          "tree_id": "13e76e9c9b632c4ffef9f3e0dd0543d2ff05fa01",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/b55488d870acba0ca13746672f55c4a37710f80b"
        },
        "date": 1794735128906,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3272250,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14903128,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11544852,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6354612,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3443344,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5315617,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28512697,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa3ca1ded7be7c55902815f729d3b7908512ac42",
          "message": "fix: combine documentation across partial members (#215)",
          "timestamp": "2026-11-15T09:34:31Z",
          "tree_id": "9d64054967eaf5407733bb4f1e5aac2c63c09654",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/fa3ca1ded7be7c55902815f729d3b7908512ac42"
        },
        "date": 1794735498353,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3188605,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14094218,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11483526,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6022747,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3447080,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5325875,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28953281,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90e74c469be41a36b71a38f16249d35061464565",
          "message": "fix: respect XML case sensitivity when sorting documentation tags (#216)",
          "timestamp": "2026-11-15T09:40:42Z",
          "tree_id": "49969187611906ae5c33adf52d74c6f2a5b8c122",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/90e74c469be41a36b71a38f16249d35061464565"
        },
        "date": 1794735863683,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3196642,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14021742,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 11444691,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6037530,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3448318,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5261534,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28727968,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5a6c09a71b741fee1567ebe709d17b5edc09cd0e",
          "message": "refactor: simplify documentation parameter ordering (#217)",
          "timestamp": "2026-11-15T09:47:07Z",
          "tree_id": "333702213da24288fb0546b41d20e4c92a75c002",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/5a6c09a71b741fee1567ebe709d17b5edc09cd0e"
        },
        "date": 1794736258971,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3232274,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14031135,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10826250,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6049857,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3441744,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5249326,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 29000011,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b33397e2366e1029f623da7bb1f484cfa5e5e4fd",
          "message": "fix: respect word boundaries in ghost-reference fast scanning (#218)",
          "timestamp": "2026-11-15T09:51:42Z",
          "tree_id": "606136a9898e61dacd9f5b0588c5b229ac2b5a02",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/b33397e2366e1029f623da7bb1f484cfa5e5e4fd"
        },
        "date": 1794736563404,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3220037,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14091825,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10788986,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6025754,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3427422,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5181852,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 29144770,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6bbb8f57a311db9f5e474c5d1971a11e8e1e5982",
          "message": "test: correct documentation fixtures and remove ineffective option (#219)",
          "timestamp": "2026-11-15T10:01:27Z",
          "tree_id": "b802ed94b29daebd18eb2c8688029a7c1c053166",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/6bbb8f57a311db9f5e474c5d1971a11e8e1e5982"
        },
        "date": 1794737102829,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3227249,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14057548,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10819794,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6043433,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3443890,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5259090,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 29382474,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea02d6ea41b1ce7578ae9e8293451c66bc8c3626",
          "message": "chore: Bump Microsoft.CodeAnalysis.Analyzers to 5.12.0 (#225)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Thomas Shephard <thomas@thomas-shephard.com>",
          "timestamp": "2026-11-26T19:40:33Z",
          "tree_id": "587b39c5b29a881a6ec183e517584f3e7798a1c0",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/ea02d6ea41b1ce7578ae9e8293451c66bc8c3626"
        },
        "date": 1795722270682,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3191487,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14068177,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10816172,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6080266,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3456416,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5179625,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 29453866,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "69d3883c43902e22d223b959e66d2564414bc569",
          "message": "fix: preserve code examples during documentation capitalization (#226)",
          "timestamp": "2026-11-28T11:55:03Z",
          "tree_id": "e12efa071fdbc4b3356511b3c025c8e9a05e0df5",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/69d3883c43902e22d223b959e66d2564414bc569"
        },
        "date": 1795867152525,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3276078,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14917600,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10787847,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6093326,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3448142,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5306189,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28726090,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c183c8878d2e8e81628f017acd1969e8554a8e1",
          "message": "fix: skip nameof arguments when scanning exceptions (#227)",
          "timestamp": "2026-11-28T13:16:12Z",
          "tree_id": "c2f71b833d678ab735340bcfee863193970bd287",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/2c183c8878d2e8e81628f017acd1969e8554a8e1"
        },
        "date": 1795871988707,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3399630,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14289745,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10855504,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6098478,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3463591,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5899407,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28749137,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b84dd92fcb364683c6425c6243c80fba0250c8f8",
          "message": "fix: ignore exceptions thrown inside catch filters (#228)",
          "timestamp": "2026-11-28T13:22:39Z",
          "tree_id": "c65aeaf88ff781a9a590562a759e1f9e0211624c",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/b84dd92fcb364683c6425c6243c80fba0250c8f8"
        },
        "date": 1795872400535,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3343126,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14938112,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10849751,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6142832,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3448535,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5532258,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28872316,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "52044479a0103199a84cdf486b21d5c9e6479f86",
          "message": "fix: scan primary constructor base calls for exceptions (#229)",
          "timestamp": "2026-11-28T13:33:51Z",
          "tree_id": "a8137f0b0215a410eee474bb34339e32a43bb793",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/52044479a0103199a84cdf486b21d5c9e6479f86"
        },
        "date": 1795873099781,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3405550,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14152440,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10827001,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6066562,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3428388,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5602414,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 29243795,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "020f733b3432ba1ac0163ba274a2bc6f0b95a95b",
          "message": "fix: resolve inherited exception docs when scanning calls (#230)",
          "timestamp": "2026-11-28T13:46:04Z",
          "tree_id": "8b66531c8a4bc0f46b74b0e26f9fa4ea69ad0e2c",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/020f733b3432ba1ac0163ba274a2bc6f0b95a95b"
        },
        "date": 1795873769983,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3370816,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14335717,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10993556,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6092445,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3464694,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5754551,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28698580,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "28ca39abd259102e983835bc9c7cab6242f9b1e4",
          "message": "fix: scan operator and conversion calls for exceptions (#231)",
          "timestamp": "2026-11-28T13:53:30Z",
          "tree_id": "a1810e9d88bd142940bb165b00b37a93a570c872",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/28ca39abd259102e983835bc9c7cab6242f9b1e4"
        },
        "date": 1795874222204,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3400375,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14275997,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10973844,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6098933,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3461464,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5795314,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28770101,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ace6348d2996f08e2abc76934fa7b61231bb40e5",
          "message": "test: verify nested exception fallback resolution (#232)",
          "timestamp": "2026-11-28T13:59:08Z",
          "tree_id": "9eb437cf3db3a92dbe020b89d7ce43536d5274f0",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/ace6348d2996f08e2abc76934fa7b61231bb40e5"
        },
        "date": 1795874574571,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3403040,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14405028,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10949690,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6112453,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3427591,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5493526,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 28698216,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "thomas@thomas-shephard.com",
            "name": "Thomas Shephard",
            "username": "Thomas-Shephard"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b0deff199532cdd148e6b7562cdaba51df5cf629",
          "message": "chore: stop assigning Dependabot pull requests (#238)",
          "timestamp": "2026-12-17T13:33:48Z",
          "tree_id": "41c6dfab9cd5570e454ad9f9817c1615f4f20dba",
          "url": "https://github.com/Thomas-Shephard/comment-sense/commit/b0deff199532cdd148e6b7562cdaba51df5cf629"
        },
        "date": 1797514652199,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CommentSense.PerformanceTests.AnalyzerBenchmarks.FullAnalysis(MethodCount: 100, ScanCalledMethods: True, GhostReferenceMode: \"strict\", SimilarityThreshold: 0.8)",
            "value": 3446934,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Analyzers\")",
            "value": 14127364,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.CodeFixes\")",
            "value": 10932899,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.DogfoodBenchmarks.AnalyzeProject(ProjectName: \"CommentSense.Core\")",
            "value": 6071296,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.LeakBenchmarks.SimulateLongSession",
            "value": 3443112,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.ParallelBenchmarks.ConcurrentAnalysis(FileCount: 100)",
            "value": 5378052,
            "unit": "bytes"
          },
          {
            "name": "CommentSense.PerformanceTests.PathologicalBenchmarks.AnalyzePathologicalDocs(DocSizeMultiplier: 10)",
            "value": 29398166,
            "unit": "bytes"
          }
        ]
      }
    ]
  }
}