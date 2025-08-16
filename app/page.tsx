import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, Play } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  const videoIds = [
    { id: "IzIHfYDAGrE", title: "【50代60代必見】ヘッドスピードが上がらない原因はこれ！" },
    { id: "IKlfAQn8IMc", title: "【50歳〜85歳まで有効】〇〇だけでスムーズに腕が回ると飛距離もグンと伸びる！" },
    { id: "qC3NOdU21t0", title: "正しい手首の動かし方。〜飛距離は手首の動きが最重要〜" },
    { id: "3vlW3UZMBY8", title: "いつまでもゴルフがヘタなのは「手首」のせいだった！" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800 text-center">クラブを引っ張る方向はどこか？</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Main Video Section */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Play className="h-6 w-6 text-red-600" />
              <h2 className="text-xl font-semibold text-gray-800">動画を視聴する</h2>
            </div>
            <div className="flex justify-center">
              <div className="relative w-full max-w-xl" style={{ aspectRatio: "16 / 9" }}>
                <iframe
                  src="https://www.youtube.com/embed/nNseaKPoaCI"
                  title="クラブを引っ張る方向はどこか？"
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Summary Section */}
        <section className="mb-12">
          <Card className="shadow-lg">
            <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-t-lg">
              <CardTitle className="text-2xl font-bold">今日のまとめ・練習メニュー</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                {/* 動画内容の要約 */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-orange-200 pb-2">
                    動画内容の要約
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <p className="text-gray-700 leading-relaxed">
                      この動画は、ゴルフスイングで飛距離を伸ばすための「クラブを引っ張る方向」に焦点を当てています。多くの人がクラブを左に引っ張ろうとして失敗するのに対し、正しく「円運動」を利用することでヘッドスピードが上がり、飛距離が伸びるという理論が解説されています。
                    </p>
                    <div className="bg-white p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-800 mb-3">ポイントは以下の3つです：</h4>
                      <ol className="space-y-2 text-gray-700">
                        <li>
                          <span className="font-semibold">1. トップからダウンスイングの始まり：</span>
                          グリップエンドを右側（打ちたい方向と逆）に引っ張るように下ろす。
                        </li>
                        <li>
                          <span className="font-semibold">2. インパクトゾーン：</span>
                          上半身は右を向いたまま、腰の回転を使ってクラブを左へ回し始める。
                        </li>
                        <li>
                          <span className="font-semibold">3. フォロースルー：</span>
                          最後にクラブが勝手に「リコック（手首が折れる動き）」し、スムーズに振り抜ける。
                        </li>
                      </ol>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      この「右→左→リコック」という動きは、スイング全体で効率的な「三角形の動き」を作り出し、自然にタメができてインサイドからクラブが降りてくるため、ドローボールが出やすくなります。
                    </p>
                  </div>
                </div>

                {/* 練習法とヒント */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-orange-200 pb-2">
                    練習法とヒント
                  </h3>
                  <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg">
                    <p className="text-gray-700 leading-relaxed mb-6">
                      シニア世代のゴルファーにとって、この理論は力任せのスイングから脱却し、無理なく飛距離を伸ばすための非常に有効なヒントになります。
                    </p>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">練習法：まずはゆっくり、体で覚える</h4>
                    <ol className="space-y-6 text-gray-700">
                      <li className="flex items-start gap-3">
                        <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                          1
                        </span>
                        <div className="leading-relaxed">
                          <p className="font-semibold">素振りで「右→左」の動きを確認する</p>
                          <p className="mt-1">
                            クラブを持たずに、またはクラブを逆さに持って、トップから右に引く動き、そして左に回す動きをゆっくりと反復練習してください。
                          </p>
                          <p className="mt-1">
                            最初は「右に引く」意識を強く持ち、上半身が左に突っ込まないように注意しましょう。
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                          2
                        </span>
                        <div className="leading-relaxed">
                          <p className="font-semibold">ハーフスイングで感触を掴む</p>
                          <p className="mt-1">
                            ボールを打つ練習では、いきなりフルスイングせず、ハーフスイングで試しましょう。
                          </p>
                          <p className="mt-1">
                            「右に引いて、腰を回す」感覚で打ち、クラブが自然に戻ってきてボールに当たる感覚を掴みます。
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                          3
                        </span>
                        <div className="leading-relaxed">
                          <p className="font-semibold">鏡を使ったセルフチェック</p>
                          <p className="mt-1">
                            動画で推奨されているように、鏡の前でスイングチェックをすると効果的です。
                          </p>
                          <p className="mt-1">
                            テイクバックからダウンスイングで、グリップエンドが体の右側に向かって動いているか、そして体が左に突っ込んでいないかを確認しましょう。
                          </p>
                        </div>
                      </li>
                    </ol>
                  </div>
                </div>

                {/* これからの課題とシニア向けのヒント */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-orange-200 pb-2">
                    シニアが意識すべきヒント
                  </h3>
                  <div className="bg-red-50 p-6 rounded-lg">
                    <ul className="space-y-4 text-gray-700">
                      <li className="flex items-start gap-3">
                        <span className="bg-red-500 text-white rounded-full w-2 h-2 flex-shrink-0 mt-2"></span>
                        <div className="leading-relaxed">
                          <span className="font-semibold">「力み」を捨てる：</span>
                          このスイングは力ではなく、体の回転とクラブの遠心力を利用するものです。無理に腕を振る必要はありません。「クラブを引っ張る」というよりは、「クラブを正しい方向に動かす」という意識に切り替えてみましょう。
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-red-500 text-white rounded-full w-2 h-2 flex-shrink-0 mt-2"></span>
                        <div className="leading-relaxed">
                          <span className="font-semibold">ドローボールを恐れない：</span>
                          「ドローは引っかけそうで怖い」と感じる方もいるかもしれませんが、この動きは自然なドロー回転を生みます。飛距離アップにはドローボールが有利なので、最初は「フックしてもいい」くらいの気持ちで試してみてください。
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-red-500 text-white rounded-full w-2 h-2 flex-shrink-0 mt-2"></span>
                        <div className="leading-relaxed">
                          <span className="font-semibold">下半身主導を意識する：</span>
                          動画内でも言及されているように、上半身が右を向いたまま、まず腰が回転を始めるのが理想です。無理に腰を回すのではなく、下半身の動きを意識して、その後にクラブがついてくる感覚を掴んでみましょう。
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* ヒント！ */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-yellow-300 pb-2 flex items-center gap-2">
                    <span className="text-2xl">💡</span>
                    ヒント！
                  </h3>
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg border-l-4 border-yellow-400">
                    <div className="text-center mb-4">
                      <h4 className="text-lg font-bold text-gray-800 mb-2">シニアがこの動画を見てやるべきこと</h4>
                    </div>
                    <ul className="space-y-3 text-gray-800 leading-relaxed list-disc pl-6">
                      <li>
                        <span className="font-semibold">動画を繰り返し見る：</span>
                        特に、クラブを「右に引く」動きと、「三角形の動き」の解説部分をじっくりと見て、動きのイメージを頭に叩き込みましょう。
                      </li>
                      <li>
                        <span className="font-semibold">クラブを持たない素振りから始める：</span>
                        まずはグリップエンドが体の右を向く感覚を掴みます。鏡の前で何度も繰り返し、体の動きとして身につけましょう。
                      </li>
                      <li>
                        <span className="font-semibold">練習場で試す：</span>
                        いきなりフルスイングせず、短いクラブ（ショートアイアンなど）でハーフスイングから始め、徐々にスイングを大きくしていきます。
                      </li>
                      <li>
                        <span className="font-semibold">結果を焦らない：</span>
                        新しいスイングに慣れるまでには時間がかかります。最初は違和感があるかもしれませんが、「飛距離アップ」を信じて継続して練習することが大切です。
                      </li>
                    </ul>
                    <div className="mt-4 p-4 bg-white rounded-lg">
                      <p className="text-gray-700 leading-relaxed text-center">
                        この理論は、手打ちになってしまいがちなシニアの方にとって、スイングの根本を見直す良いきっかけになるはずです。無理のない範囲で、楽しみながら取り組んでみてください。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Senior Must-See Videos */}
        <section className="mb-12">
          <Card className="shadow-lg">
            <CardHeader className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-t-lg">
              <CardTitle className="text-2xl font-bold">シニア必修の動画</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {videoIds.map((video) => (
                  <div key={video.id} className="flex flex-col items-center">
                    <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                      <iframe
                        src={`https://www.youtube.com/embed/${video.id}`}
                        title={video.title}
                        allowFullScreen
                        className="absolute top-0 left-0 w-full h-full rounded-lg"
                        loading="lazy"
                      />
                    </div>
                    <p className="mt-2 text-sm font-medium text-gray-700 text-center">{video.title}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Comment CTA Section */}
        <section className="text-center">
          <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg">
            <CardContent className="p-8">
              <div className="flex flex-col items-center gap-4">
                <MessageCircle className="h-12 w-12" />
                <h2 className="text-2xl font-bold">あなたの感想をお聞かせください！</h2>
                <p className="text-orange-100 max-w-md">
                  動画を見た感想や、実践してみた結果など、ぜひコメントで教えてください。
                  皆さんの体験談が他の方の励みになります。
                </p>
                <Link href="https://youtu.be/nNseaKPoaCI" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-3 text-lg shadow-lg"
                  >
                    感想をコメントしてね！
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© 2025 50代60代必見 今からでも出来る強烈なインパクトの作りかた</p>
        </div>
      </footer>
    </div>
  )
}
