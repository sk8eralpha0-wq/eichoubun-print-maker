import { G1 } from './passages-g1.js';
import { G2 } from './passages-g2.js';
import { G3 } from './passages-g3.js';

// 内蔵のオリジナル長文（このアプリのために書き下ろしたもの。教科書・入試問題からの転載はしない）。
//
// 本文は段落 → 文 [英文, 日本語訳]。英文の中の印から設問を作る（1つの文から出すのは1問だけ）。
//   {f:went|go}     語形変化：正解|かっこに示すもとの形
//   {v:library}     語群から選ぶ空所補充
//   {o:to read it}  並べかえ（正しい語順。まとめて扱う語は _ でつなぐ）
//   {r:it|古い時計}  下線部の指すもの（日本語）
//   先頭の *        下線部和訳にも使える文
// tf：内容に合うか [文, 正しければ1, 解説]／mc：英語の質問 [質問, [正解, ほか3つ]]
// qa：英問英答 [質問, 答え]／desc：日本語で説明 [問い, 答え]
// skip：本文では別の意味になるので、単語の準備に出さない表現
// gloss：本文での意味（単語データの意味より優先）／notes：本文の下に付ける（注）
// unit：この単元まで習えば読める（単元別の画面でここに並ぶ）。units：文法の準備に出す単元
export const PASSAGES = [
  ...G1, ...G2, ...G3,
  {
    id: 'g1-friend', unit: 'g1-u12', grade: 1, title: 'My Friend Emma', ja: '友達のエマ', genre: '人物紹介', units: ['g1-u06', 'g1-u12', 'g1-u09'],
    notes: {}, gloss: { from: '～出身の', near: '～の近くに' },
    text: [
      [
        ['Hello, I am Sota.', 'こんにちは、ぼくはソウタです。'],
        ['I am a junior high school student in Nagano.', 'ぼくは長野の中学生です。'],
        ['This is my friend Emma.', 'こちらは友達のエマです。'],
        ['She is from Canada, and she {f:lives|live} near my house.', '彼女はカナダ出身で、ぼくの家の近くに住んでいます。'],
      ],
      [
        ['*Emma {f:studies|study} Japanese every day.', 'エマは毎日、日本語を勉強します。'],
        ['She can read hiragana, but she {o:cannot read many kanji}.', '彼女はひらがなは読めますが、漢字はあまりたくさん読めません。'],
        ['I often help {r:her|エマ}.', 'ぼくはよく彼女を手伝います。'],
        ['She sings English songs for me.', '彼女はぼくに英語の歌を歌ってくれます。'],
      ],
      [
        ['Emma {f:has|have} a big dog.', 'エマは大きな犬を飼っています。'],
        ['{r:Its|エマの犬の} name is Maple.', 'その名前はメープルです。'],
        ['Maple {v:runs} very fast.', 'メープルはとても速く走ります。'],
        ['*On Sundays, we {v:walk} with Maple in the park.', '日曜日に、ぼくたちはメープルと公園を散歩します。'],
        ['Many {v:children} come to Maple and smile.', 'たくさんの子どもたちがメープルのところに来て、ほほえみます。'],
        ['Do you have a {v:pet}, too?', 'あなたもペットを飼っていますか。'],
        ['{o:what do you do} on Sundays?', 'あなたは日曜日に何をしますか。'],
      ],
    ],
    tf: [
      ['エマはカナダの出身である。', 1, '第1段落に She is from Canada とある。'],
      ['エマは漢字をたくさん読むことができる。', 0, 'she cannot read many kanji とあり、あまり読めない。'],
      ['メープルは走るのがとても速い。', 1, 'Maple runs very fast. とある。'],
      ['ソウタたちは土曜日に公園を散歩する。', 0, 'On Sundays とあるので、日曜日。'],
      ['エマの家はソウタの家から遠い。', 0, 'she lives near my house とあり、近くに住んでいる。'],
    ],
    mc: [
      ['What does Emma study every day?', ['Japanese', 'English', 'Music', 'Math']],
      ['What is Maple?', ["It is Emma's dog.", "It is Sota's dog.", 'It is a park in Nagano.', 'It is an English song.']],
    ],
    qa: [
      ['Where is Emma from?', 'She is from Canada.'],
      ['Can Emma read hiragana?', 'Yes, she can.'],
      ["What is the name of Emma's dog?", 'It is Maple.'],
    ],
    desc: [
      ['ソウタとエマは、日曜日に何をしますか。日本語で書きなさい。', '（エマの犬の）メープルと公園を散歩する。'],
      ['エマはソウタのために何をしてくれますか。日本語で書きなさい。', '英語の歌を歌ってくれる。'],
    ],
  },
  {
    id: 'g1-lunch', unit: 'g1-u17', grade: 1, title: 'Lunch Time at Our School', ja: '学校の昼食の時間', genre: '学校生活', units: ['g1-u17', 'g1-u05', 'g1-u13'],
    notes: { menu: '献立' }, gloss: { clock: '時計', carry: '運ぶ', turn: '順番', serve: '（食事を）出す・配る' },
    text: [
      [
        ['Look at this picture.', 'この写真を見てください。'],
        ['It is lunch time at our school.', '私たちの学校の昼食の時間です。'],
        ['*There {f:are|be} thirty students in the classroom.', '教室には30人の生徒がいます。'],
        ['Some students are {f:carrying|carry} milk and bread.', '牛乳とパンを運んでいる生徒もいます。'],
        ['Ken is wearing a white {v:cap}.', 'ケンは白いぼうしをかぶっています。'],
        ['{r:He|ケン} is serving hot soup.', '彼は温かいスープを配っています。'],
      ],
      [
        ['*Our town has many {v:farms}.', '私たちの町には農場がたくさんあります。'],
        ['We eat fresh {v:vegetables} from them every day.', '私たちは毎日、そこでとれた新鮮な野菜を食べます。'],
        ['Mr. Mori is a farmer, and {o:he grows good tomatoes}.', '森さんは農家の人で、おいしいトマトを育てています。'],
        ['He sometimes {f:comes|come} to our school and eats lunch with us.', '彼はときどき私たちの学校に来て、私たちといっしょに昼食を食べます。'],
        ['We always ask {r:him|森さん} many questions.', '私たちはいつも彼にたくさん質問をします。'],
      ],
      [
        ['Today there is a new {v:dish} on the menu.', '今日は献立に新しい料理があります。'],
        ['It is tomato curry!', 'それはトマトカレーです。'],
        ['{o:how many tomatoes are} there in the curry?', 'カレーにはトマトがいくつ入っていますか。'],
        ['There are one hundred!', '100個です。'],
        ['*Everyone is eating it and smiling.', 'みんなそれを食べて、ほほえんでいます。'],
      ],
    ],
    tf: [
      ['写真の教室には30人の生徒がいる。', 1, 'There are thirty students in the classroom. とある。'],
      ['ケンは牛乳とパンを運んでいる。', 0, 'ケンは温かいスープを配っている（He is serving hot soup.）。'],
      ['森さんはトマトを育てている農家の人である。', 1, 'Mr. Mori is a farmer, and he grows good tomatoes. とある。'],
      ['森さんは毎日、学校で昼食を食べる。', 0, 'sometimes（ときどき）とあり、毎日ではない。'],
      ['トマトカレーは今日の新しい料理である。', 1, 'a new dish on the menu がトマトカレー。'],
    ],
    mc: [
      ['What is Ken doing in the picture?', ['He is serving soup.', 'He is drinking milk.', 'He is growing tomatoes.', 'He is asking questions.']],
      ['How many tomatoes are there in the curry?', ['One hundred.', 'Thirty.', 'Ten.', 'Three hundred.']],
    ],
    qa: [
      ["What color is Ken's cap?", 'It is white.'],
      ['Does Mr. Mori grow tomatoes?', 'Yes, he does.'],
      ['What is the new dish?', 'It is tomato curry.'],
    ],
    desc: [
      ['生徒たちが毎日食べている野菜は、どこでとれたものですか。日本語で書きなさい。', '町にある（たくさんの）農場。'],
      ['森さんは学校に来たとき、生徒たちと何をしますか。日本語で書きなさい。', 'いっしょに昼食を食べる。'],
    ],
  },
  {
    id: 'g1-cat', unit: 'g1-u17', grade: 1, title: 'A Cat in the Rain', ja: '雨の中のねこ', genre: '物語', units: ['g1-u14', 'g1-u15', 'g1-u16'],
    notes: { 'meow': 'ニャー（ねこの鳴き声）', 'collar': '首輪' }, gloss: { cold: '寒い・冷たい', last: 'この前の', hard: '激しく', home: '家へ' },
    text: [
      [
        ['Last Friday, it {f:was|be} raining hard after school.', 'この前の金曜日、放課後に雨が激しく降っていました。'],
        ['*Aya was {f:walking|walk} home with her brother Yuta.', 'アヤは弟のユウタと歩いて家に帰るところでした。'],
        ['Then they {f:heard|hear} a small voice.', 'そのとき、2人は小さな声を聞きました。'],
        ['"Meow, meow."', '「ニャー、ニャー。」'],
        ['A white cat {o:was sitting under a tree}.', '白いねこが木の下にすわっていました。'],
        ['{r:It|白いねこ} was wet and cold.', 'それはぬれていて、寒そうでした。'],
      ],
      [
        ['*They {f:took|take} the cat to their house.', '2人はそのねこを家に連れて行きました。'],
        ['Yuta gave it some warm {v:milk}.', 'ユウタはそれに温かいミルクをあげました。'],
        ['Aya looked at its red collar.', 'アヤはその赤い首輪を見ました。'],
        ['There was a phone {v:number} on it.', 'そこには電話番号がありました。'],
        ['Aya called the number, and an old woman {v:answered}.', 'アヤがその番号に電話すると、年配の女性が出ました。'],
        ['"{o:where did you find my cat}?"', '「私のねこをどこで見つけましたか。」'],
        ['The woman was crying.', 'その女性は泣いていました。'],
      ],
      [
        ['She came to their house by {v:taxi}.', '彼女はタクシーで2人の家に来ました。'],
        ['*The cat ran to {r:her|（年配の）女性} and closed its eyes in her arms.', 'ねこは彼女のところへ走っていき、腕の中で目を閉じました。'],
        ['The rain stopped, and the sky {f:became|become} bright.', '雨がやみ、空が明るくなりました。'],
        ['Aya and Yuta were very happy.', 'アヤとユウタはとてもうれしい気持ちでした。'],
      ],
    ],
    tf: [
      ['アヤは学校の帰り道にねこを見つけた。', 1, 'after school、walking home とある。'],
      ['ねこは車の下にいた。', 0, 'under a tree とあり、木の下。'],
      ['ねこの首輪には電話番号があった。', 1, 'There was a phone number on it. とある。'],
      ['女性は歩いて2人の家に来た。', 0, 'by taxi とあり、タクシーで来た。'],
      ['女性が来たあと、雨はさらに強くなった。', 0, 'The rain stopped とあり、雨はやんだ。'],
    ],
    mc: [
      ['What did Yuta give the cat?', ['Some warm milk.', 'Some cold water.', 'A red collar.', 'A small fish.']],
      ['Who was the old woman?', ["She was the cat's owner.", "She was Aya's grandmother.", 'She was a taxi driver.', "She was Yuta's teacher."]],
    ],
    qa: [
      ['What color was the cat?', 'It was white.'],
      ['Did Aya call the number?', 'Yes, she did.'],
      ['How did the woman come to their house?', 'She came by taxi.'],
    ],
    desc: [
      ['アヤは、どのようにしてねこの飼い主に連絡しましたか。日本語で書きなさい。', '首輪にあった電話番号に電話をかけた。'],
      ['ねこは女性を見て、どうしましたか。日本語で書きなさい。', '女性のところへ走っていき、腕の中で目を閉じた。'],
      ['女性が、アヤと話しながら泣いていたのは、なぜだと考えられますか。', 'いなくなったねこが見つかって、うれしかったから。', 'Where did you find my cat?'],
    ],
  },
  {
    id: 'g1-sports', unit: 'g1-u16', grade: 1, title: 'Our Big Rope', ja: '私たちの大なわ', genre: '学校行事', units: ['g1-u14', 'g1-u08', 'g1-u11'],
    notes: { rope: 'なわ' }, gloss: { fall: '転ぶ', time: '～回', back: '背中', sound: '音', drum: '太鼓' },
    text: [
      [
        ['Our sports day was on {v:October} 10.', '私たちの運動会は10月10日でした。'],
        ['*My class {f:practiced|practice} jump rope every morning for three weeks.', '私のクラスは3週間、毎朝なわとびを練習しました。'],
        ['At first, we {o:jumped only_five times}.', '最初は、5回しかとべませんでした。'],
        ['Some students {f:were|be} angry, and some students did not come.', '怒っている生徒もいたし、練習に来ない生徒もいました。'],
      ],
      [
        ['One day, our leader Mai {f:brought|bring} a drum.', 'ある日、リーダーのマイが太鼓を持ってきました。'],
        ['"Listen to the {v:sound}, and jump together," she said.', '「音を聞いて、いっしょにとんでね」と彼女は言いました。'],
        ['*"Don\'t look at your feet."', '「足を見ないで。」'],
        ['"Look at the {v:back} of your friend."', '「友達の背中を見て。」'],
        ['{r:Her|マイの} idea was very good.', '彼女のアイデアはとてもよいものでした。'],
        ['We jumped twenty times on that day!', 'その日、私たちは20回とびました。'],
      ],
      [
        ['On sports day, our class {o:did not win the race}.', '運動会で、私たちのクラスは競争に勝ちませんでした。'],
        ['*We jumped thirty times, and Class B {f:jumped|jump} forty times.', '私たちは30回、B組は40回とびました。'],
        ['But {v:everyone} in our class was smiling.', 'でも、私たちのクラスはみんなほほえんでいました。'],
        ['Mai played {r:it|太鼓} again after school, and we jumped once more under the blue sky.', 'マイは放課後にもう一度それをたたき、私たちは青空の下でもう一度とびました。'],
      ],
    ],
    tf: [
      ['クラスは3週間、毎朝練習した。', 1, 'every morning for three weeks とある。'],
      ['最初の練習では20回とぶことができた。', 0, '最初は5回だけ。20回とべたのは、マイが太鼓を持ってきた日。'],
      ['マイは「自分の足を見て」と言った。', 0, "Don't look at your feet. とあり、足を見ないように言った。"],
      ['運動会ではB組のほうが多くとんだ。', 1, '私たちは30回、B組は40回。'],
      ['クラスのみんなは結果にがっかりして泣いた。', 0, 'everyone in our class was smiling とある。'],
    ],
    mc: [
      ['What did Mai bring one day?', ['A drum.', 'A new rope.', 'A picture.', 'A ball.']],
      ['How many times did the class jump on sports day?', ['Thirty times.', 'Five times.', 'Twenty times.', 'Forty times.']],
    ],
    qa: [
      ['When was the sports day?', 'It was on October 10.'],
      ['Who was the leader of the class?', 'Mai was.'],
      ['Did all the students practice at first?', "No, they didn't."],
    ],
    desc: [
      ['マイは練習のとき、何を見るように言いましたか。日本語で書きなさい。', '友達の背中。'],
      ['運動会の日の放課後、クラスのみんなは何をしましたか。日本語で書きなさい。', '（マイの太鼓に合わせて）青空の下でもう一度なわとびをした。'],
      ['運動会のときのクラスは、練習を始めたころと比べて、どのように変わったと考えられますか。', 'はじめはばらばらだったが、1つにまとまった。', 'some students did not come / everyone in our class was smiling'],
    ],
  },
  {
    id: 'g2-library', unit: 'g2-u10', grade: 2, title: 'A Little Library on the Street', ja: '道ばたの小さな図書館', genre: '地域・社会', units: ['g2-u08', 'g2-u10', 'g2-u09'], skip: ['a little'],
    notes: {}, gloss: { little: '小さい', leave: '置いていく', mind: '心', front: '前', closed: '閉まった', return: '返す' },
    text: [
      [
        ['There is a small wooden box in front of Mr. Ono\'s house.', '小野さんの家の前に、小さな木の箱があります。'],
        ['It looks like a bird house, but there are about fifty books in {r:it|（小さな）木の箱}.', '鳥の巣箱のように見えますが、中には約50冊の本があります。'],
        ['This is a "little library."', 'これは「小さな図書館」です。'],
        ['*You don\'t need a card {f:to borrow|borrow} a book.', '本を借りるのにカードは必要ありません。'],
        ['You can just take one and return it {v:later}.', 'ただ1冊取って、あとで返せばよいのです。'],
      ],
      [
        ['Mr. Ono {f:started|start} {r:this|小さな図書館} three years ago because the {v:bookstore} in his town closed.', '小野さんは、町の本屋が閉店したので、3年前にこれを始めました。'],
        ['He thought that children {o:needed a place to find} new books.', '彼は、子どもたちには新しい本を見つける場所が必要だと思いました。'],
        ['At first, only a few people stopped to look at the box.', '最初は、立ち止まって箱を見る人はほんの少ししかいませんでした。'],
        ['*But when he put a chair next to it, people began to sit and read there.', 'しかし、彼がそのとなりにいすを置くと、人々はそこにすわって本を読み始めました。'],
        ['Some of them left their own books for other {v:readers}.', '自分の本をほかの読者のために置いていく人もいました。'],
      ],
      [
        ['One day, Mr. Ono {f:found|find} a letter in a book.', 'ある日、小野さんは本の中に手紙を見つけました。'],
        ['It was from a {v:girl}, and her name was Rio.', 'それは女の子からで、名前はリオといいました。'],
        ['*"I didn\'t like reading before, but I enjoyed {f:reading|read} this story."', '「前は読書が好きではなかったけれど、この物語は楽しく読みました。」'],
        ['"Now I {o:want to write my own} story."', '「今は自分の物語を書きたいです。」'],
        ['Mr. Ono smiled and put the letter on his {v:wall}.', '小野さんはほほえんで、その手紙を壁にはりました。'],
        ['*"If you share a book, you can share a dream, too," he says.', '「本を分かち合えば、夢も分かち合えますよ」と彼は言います。'],
      ],
    ],
    tf: [
      ['「小さな図書館」で本を借りるには、カードがいる。', 0, "You don't need a card とあり、カードはいらない。"],
      ['小野さんが図書館を始めたのは、町の本屋が閉店したからである。', 1, 'because the bookstore in his town closed とある。'],
      ['いすを置くと、そこで本を読む人が出てきた。', 1, 'people began to sit and read there とある。'],
      ['本を置いていってくれる人は、だれもいなかった。', 0, 'Some of them left their own books とある。'],
      ['リオは前から読書が大好きだった。', 0, "I didn't like reading before とある。"],
    ],
    mc: [
      ['What did Mr. Ono put next to the box?', ['A chair.', 'A bird house.', 'A letter.', 'A card.']],
      ['What does Rio want to do now?', ['She wants to write her own story.', 'She wants to open a bookstore.', 'She wants to make a wooden box.', "She wants to live in Mr. Ono's house."]],
    ],
    qa: [
      ['How many books are there in the box?', 'There are about fifty (books).'],
      ['When did Mr. Ono start the little library?', 'He started it three years ago.'],
      ['Where did Mr. Ono find the letter?', 'He found it in a book.'],
    ],
    desc: [
      ['小野さんが「小さな図書館」を始めたとき、子どもたちには何が必要だと考えましたか。日本語で書きなさい。', '新しい本を見つける（ための）場所。'],
      ['リオの読書に対する気持ちは、どのように変わりましたか。日本語で書きなさい。', '前は好きではなかったが、本を楽しく読み、今は自分の物語を書きたいと思っている。'],
      ['小野さんがリオの手紙を壁にはったのは、なぜだと考えられますか。', '本を通して夢が生まれたことが、とてもうれしかったから。', 'you can share a dream, too'],
    ],
  },
  {
    id: 'g2-homestay', unit: 'g2-u10', grade: 2, title: 'An E-mail from Lucas', ja: 'ルーカスからのメール', genre: 'メール', units: ['g2-u05', 'g2-u06', 'g2-u10'],
    notes: { 'host family': 'ホストファミリー（留学生を受け入れる家族）' }, gloss: { stay: '滞在する', free: '自由な', worry: '心配する', weather: '天気' },
    text: [
      [
        ['Hi Haruto,', 'ハルトへ'],
        ['Thank you for your e-mail.', 'メールをありがとう。'],
        ['I am so glad that you {f:are|be} going to stay with us this summer.', 'この夏、きみがぼくたちの家に滞在すると聞いてとてもうれしいです。'],
        ['*My family {o:will meet you at the airport} on July 25.', '7月25日に、ぼくの家族が空港できみを迎えます。'],
        ['You don\'t have to worry about anything.', '何も心配しなくていいですよ。'],
      ],
      [
        ['You {f:asked|ask} me about the {v:weather} in my city.', 'きみはぼくの町の天気についてたずねましたね。'],
        ['It is winter here in July, so you {v:must} bring a warm coat.', 'こちらは7月が冬なので、暖かいコートを持ってこなければいけません。'],
        ['*If it {f:snows|snow}, we will go skiing in the mountains.', 'もし雪が降ったら、山へスキーに行きましょう。'],
        ['Can you ski?', 'スキーはできますか。'],
        ['If you can\'t, my sister will {v:teach} you.', 'もしできなければ、姉が教えます。'],
        ['{r:She|ルーカスの姉} is a very good skier.', '彼女はスキーがとてもじょうずです。'],
      ],
      [
        ['I have one question.', '1つ質問があります。'],
        ['My mother wants to cook something special when you {v:arrive}.', '母は、きみが着いたら何か特別なものを作りたがっています。'],
        ['What is your favorite {v:food}?', 'きみのいちばん好きな食べ物は何ですか。'],
        ['*Please tell me before you leave Japan.', '日本を出発する前に教えてください。'],
        ['Also, my school friends {o:want to learn about Japanese} festivals.', 'それから、ぼくの学校の友達が日本のお祭りについて知りたがっています。'],
        ['Could you show {r:them|ルーカスの学校の友達} some pictures?', '彼らに写真を見せてもらえますか。'],
        ['I can\'t wait to see you!', 'きみに会うのが待ちきれません。'],
        ['Your friend, Lucas', 'きみの友達　ルーカスより'],
      ],
    ],
    tf: [
      ['ハルトは夏にルーカスの家に滞在する予定である。', 1, 'you are going to stay with us this summer とある。'],
      ['ルーカスの町では、7月は夏である。', 0, 'It is winter here in July とあり、冬。'],
      ['ルーカスの姉はスキーがじょうずである。', 1, 'She is a very good skier. の She は姉（my sister）。'],
      ['ハルトは空港から一人でルーカスの家まで行く。', 0, '家族が空港で迎える（My family will meet you at the airport）。'],
      ['ルーカスの友達は、日本のお祭りに興味がある。', 1, 'want to learn about Japanese festivals とある。'],
    ],
    mc: [
      ['What must Haruto bring?', ['A warm coat.', 'Some special food.', 'A pair of skis.', 'A birthday present.']],
      ['Why did Lucas ask about food?', ['His mother wants to cook something special.', 'He wants to open a restaurant.', 'His friends want to eat Japanese food.', 'Haruto is a good cook.']],
    ],
    qa: [
      ['When is Haruto going to arrive at the airport?', 'He is going to arrive on July 25.'],
      ['What will they do if it snows?', 'They will go skiing (in the mountains).'],
      ["Who will teach Haruto to ski if he can't?", "Lucas's sister will."],
    ],
    desc: [
      ['ルーカスが、日本を出発する前に教えてほしいと言っていることは何ですか。日本語で書きなさい。', 'ハルトのいちばん好きな食べ物。'],
      ['ルーカスはハルトに、学校の友達に何をしてほしいと頼んでいますか。日本語で書きなさい。', '（日本のお祭りの）写真を見せること。'],
      ['ルーカスの町は、北半球と南半球のどちらにあると考えられますか。理由も書きなさい。', '南半球。7月が冬だから。', 'It is winter here in July'],
    ],
  },
  {
    id: 'g2-class-survey', unit: 'g2-u12', grade: 2, title: 'How Do You Come to School?', ja: '通学についてのスピーチ', genre: 'スピーチ・調査', units: ['g2-u11', 'g2-u12', 'g2-u10'],
    notes: { survey: '調査' }, gloss: { way: '方法', minute: '分', foot: '足（on foot 徒歩で）', result: '結果' },
    text: [
      [
        ['Good morning, everyone.', 'みなさん、おはようございます。'],
        ['Today I {f:am|be} going to talk about our way to school.', '今日は、私たちの通学方法について話します。'],
        ['Last week I asked forty students in this class, "How do you come to school?"', '先週、このクラスの40人の生徒に「どうやって学校に来ますか」とたずねました。'],
        ['*Coming by bike was {f:the most popular|popular} way of all.', '自転車で来るのが、全部の中で一番人気のある方法でした。'],
        ['Twenty students {v:chose} {r:it|自転車で来ること}.', '20人がそれを選びました。'],
        ['Walking was {o:more popular than the bus}.', '徒歩はバスより人気がありました。'],
        ['Twelve students walk, and eight students take the bus.', '12人が歩き、8人がバスに乗ります。'],
      ],
      [
        ['Which is the {f:fastest|fast} way from the station to our school?', '駅から学校まで、一番速い方法はどれでしょうか。'],
        ['My friends and I tried all three on a rainy {v:morning}.', '友達と私は、雨の朝に3つ全部を試しました。'],
        ['The bus took twenty minutes because there {f:were|be} many cars on the road.', '道路に車がたくさんあったので、バスは20分かかりました。'],
        ['Walking took fifteen minutes.', '徒歩は15分かかりました。'],
        ['*Surprisingly, walking {o:was faster than taking the bus}!', '驚いたことに、歩くほうがバスに乗るより速かったのです。'],
        ['The bike took only seven minutes, but riding a bike in the {v:rain} was not safe.', '自転車はたった7分でしたが、雨の中で自転車に乗るのは安全ではありませんでした。'],
      ],
      [
        ['*I learned that the fastest way is not always the {f:best|good} way.', '一番速い方法がいつも一番よい方法とは限らないとわかりました。'],
        ['On sunny days, I like my bike better than the bus.', '晴れの日は、私はバスより自転車のほうが好きです。'],
        ['On rainy days, I will {v:walk} with my friends.', '雨の日は、友達と歩こうと思います。'],
        ['Talking with {r:them|友達} is as fun as riding a bike.', '彼らと話すのは、自転車に乗るのと同じくらい楽しいです。'],
        ['Thank you for {v:listening}.', '聞いてくれてありがとうございました。'],
      ],
    ],
    tf: [
      ['このクラスで一番多い通学方法は自転車である。', 1, '20人が選び、the most popular とある。'],
      ['バスで通う生徒は、歩いて通う生徒より多い。', 0, '徒歩12人、バス8人で、徒歩のほうが多い。'],
      ['雨の朝、バスは徒歩より時間がかかった。', 1, 'バスは20分、徒歩は15分。'],
      ['話し手は、一番速い方法がいつも一番よいと考えている。', 0, 'the fastest way is not always the best way とある。'],
      ['話し手は雨の日も自転車で通うつもりである。', 0, 'On rainy days, I will walk with my friends. とある。'],
    ],
    mc: [
      ['How many students walk to school?', ['Twelve students do.', 'Eight students do.', 'Twenty students do.', 'Forty students do.']],
      ['Why did the bus take twenty minutes?', ['There were many cars on the road.', 'The bus was very old.', 'The station was closed.', 'The driver was sick.']],
    ],
    qa: [
      ['How long did it take by bike?', 'It took (only) seven minutes.'],
      ['How many students answered the question?', 'Forty students did.'],
      ['Which does the speaker like better on sunny days, the bike or the bus?', '(He / She likes) the bike (better).'],
    ],
    desc: [
      ['雨の朝に試したとき、自転車にはどんな問題がありましたか。日本語で書きなさい。', '一番速かったが、雨の中で乗るのは安全ではなかった。'],
      ['話し手がこの調査から学んだことを、日本語で書きなさい。', '一番速い方法が、いつも一番よい方法とは限らないこと。'],
      ['話し手が、3つの方法を自分たちで試したのは、なぜだと考えられますか。', '人気を調べただけでは、どれがいちばん速いかわからないから。', 'Which is the fastest way from the station to our school?'],
    ],
  },
  {
    id: 'g2-washi', unit: 'g2-u14', grade: 2, title: 'Paper for a Thousand Years', ja: '千年もつ紙', genre: '日本文化', units: ['g2-u13', 'g2-u14', 'g2-u12'],
    notes: { kozo: 'コウゾ（和紙の原料になる木）', museum: '博物館・美術館' }, gloss: { last: '長持ちする', long: '長い', light: '軽い', repair: '修理する', thin: 'うすい' },
    text: [
      [
        ['Do you know washi?', '和紙を知っていますか。'],
        ['It is traditional Japanese paper, and it {f:is|be} made from plants such as kozo.', 'それは日本の伝統的な紙で、コウゾなどの植物から作られます。'],
        ['*Japanese people have {f:used|use} washi for more than a thousand years.', '日本人は千年以上、和紙を使っています。'],
        ['It is thin and light, but it is {v:stronger} than it looks.', 'うすくて軽いですが、見た目より丈夫です。'],
        ['Some very old books can still be read because {o:they were made of washi}.', 'とても古い本の中には、和紙で作られているので今でも読めるものがあります。'],
      ],
      [
        ['Today, {r:this|和紙} paper is used in a surprising way.', '今日、この紙は意外な方法で使われています。'],
        ['*Old pictures and books in {v:museums} around the world are repaired with washi.', '世界中の博物館や美術館にある古い絵や本が、和紙で修理されています。'],
        ['It is as thin as the wing of an insect, so people {v:cannot} see it easily after the work.', '虫の羽と同じくらいうすいので、作業のあと、人々は簡単にはそれに気づきません。'],
      ],
      [
        ['Ms. Hayashi is a young washi maker.', '林さんは若い和紙職人です。'],
        ['She has {f:made|make} washi for five years.', '彼女は5年間、和紙を作っています。'],
        ['"The winter work is hard because we use very {v:cold} water," she says.', '「とても冷たい水を使うので、冬の仕事は大変です」と彼女は言います。'],
        ['"But I {o:have never wanted to stop}."', '「でも、やめたいと思ったことは一度もありません。」'],
        ['"I make paper today, and it will still be here after I am {v:gone}."', '「私は今日紙を作り、それは私がいなくなったあともここに残ります。」'],
        ['*"When I think about {r:that|今日作った紙が、自分がいなくなったあとも残ること}, I feel proud."', '「そのことを考えると、誇らしい気持ちになります。」'],
      ],
    ],
    tf: [
      ['和紙は植物から作られる。', 1, 'made from plants such as kozo とある。'],
      ['和紙は軽いが、見た目どおり弱い紙である。', 0, 'stronger than it looks とあり、見た目より丈夫。'],
      ['世界の博物館や美術館で、和紙が修理に使われている。', 1, 'Old pictures and books … are repaired with washi. とある。'],
      ['林さんは和紙作りをやめたいと思ったことがある。', 0, 'I have never wanted to stop. とある。'],
      ['林さんは、冬の仕事は楽だと言っている。', 0, 'The winter work is hard とある。'],
    ],
    mc: [
      ['Why is the winter work hard?', ['Washi makers use very cold water.', 'There are no plants in winter.', 'Museums are closed in winter.', 'The paper becomes too thin.']],
      ['How long has Ms. Hayashi made washi?', ['For five years.', 'For fifty years.', 'For ten years.', 'For a thousand years.']],
    ],
    qa: [
      ['Is washi stronger than it looks?', 'Yes, it is.'],
      ['What are repaired with washi around the world?', 'Old pictures and books (in museums) are.'],
      ['How long have Japanese people used washi?', 'They have used it for more than a thousand years.'],
    ],
    desc: [
      ['とても古い本が今でも読めるのは、なぜですか。日本語で書きなさい。', '（丈夫な）和紙で作られているから。'],
      ['和紙が絵や本の修理に使われたあと、人々がそれに簡単に気づかないのはなぜですか。日本語で書きなさい。', '虫の羽と同じくらいうすいから。'],
      ['林さんが "I feel proud" と言ったのは、なぜだと考えられますか。', '自分の作った紙が、自分がいなくなったあとも残り続けるから。', 'it will still be here after I am gone'],
    ],
  },
  {
    id: 'g3-clock', unit: 'g3-u08', grade: 3, title: 'The Station Clock', ja: '駅の時計', genre: '物語', units: ['g3-u01', 'g3-u08', 'g3-u03'],
    notes: { conductor: '車掌', digital: 'デジタルの', fix: '～を修理する', polish: '～をみがく' }, gloss: { fix: '修理する', hands: '（時計の）針', stopped: '止まった', turn: '回す', kept: '～し続けた（keepの過去形）', minute: '分', platform: '（駅の）ホーム' },
    text: [
      [
        ['There is an old clock in Minami Station.', '南駅には古い時計があります。'],
        ['It has {f:been|be} there since the station opened ninety years ago.', '90年前に駅が開業してから、ずっとそこにあります。'],
        ['*Every person who {f:uses|use} the station knows its deep, warm sound.', '駅を使う人はだれでも、その深くて温かい音を知っています。'],
        ['But one morning last spring, {r:it|（南駅の）古い時計} suddenly stopped.', 'しかし、この前の春のある朝、それは突然止まりました。'],
      ],
      [
        ['The station workers {v:decided} to buy a digital clock.', '駅員たちはデジタル時計を買うことに決めました。'],
        ['"It is {o:too old to repair}," one of them said.', '「古すぎて修理できない」とその中の1人が言いました。'],
        ['When Nao, a high school student, heard the news, she felt sad.', '高校生のナオは、その知らせを聞いて悲しくなりました。'],
        ['*Her grandfather, who was a conductor, often {f:told|tell} her stories about the clock.', '車掌だった祖父が、その時計の話をよくしてくれていたのです。'],
        ['She {o:asked the workers to wait} for one month.', '彼女は駅員たちに、1か月待ってくれるように頼みました。'],
      ],
      [
        ['Nao looked for a person who could fix {r:it|（南駅の）古い時計}.', 'ナオはそれを直せる人をさがしました。'],
        ['She visited twelve shops, but the answer was always "No."', '12の店を訪ねましたが、答えはいつも「いいえ」でした。'],
        ['Finally, she met Mr. Kudo, an eighty-year-old man who {v:closed} his shop a long time ago.', 'ついに彼女は、ずっと前に店を閉めた80歳の工藤さんに出会いました。'],
        ['*"I will show you how {f:to fix|fix} it," he said, "but you must use your own hands."', '「直し方を教えてあげよう。でも、自分の手を使わなければいけないよ」と彼は言いました。'],
        ['Nao went to his house every day after school and polished each small part.', 'ナオは毎日放課後に彼の家へ行き、小さな部品を1つずつみがきました。'],
      ],
      [
        ['On the last day of the month, the workers {v:put} the clock back on the wall.', 'その月の最後の日、駅員たちは時計を壁に戻しました。'],
        ['People on the platform became {v:quiet}.', 'ホームの人々は静かになりました。'],
        ['Then the deep, warm {v:sound} filled the station again.', 'すると、深くて温かい音が再び駅に響きわたりました。'],
        ['*Nao has not {f:decided|decide} her future job yet, but she knows one thing.', 'ナオは将来の仕事をまだ決めていませんが、1つだけわかっていることがあります。'],
        ['There are things that are worth saving.', '守る価値のあるものがあるということです。'],
      ],
    ],
    tf: [
      ['古い時計は、駅が開業したときからそこにある。', 1, 'since the station opened ninety years ago とある。'],
      ['駅員たちは、はじめから古い時計を修理するつもりだった。', 0, 'デジタル時計を買うことに決めていた。'],
      ['ナオの祖父は時計店を営んでいた。', 0, '祖父は車掌だった（who was a conductor）。'],
      ['ナオは工藤さんに会う前に、12の店を訪ねた。', 1, 'She visited twelve shops, … Finally, she met Mr. Kudo とある。'],
      ['工藤さんは一人で時計を直し、ナオは見ていただけだった。', 0, 'you must use your own hands と言われ、ナオが部品をみがいた。'],
      ['ナオは将来、時計職人になると決めた。', 0, 'Nao has not decided her future job yet とある。'],
    ],
    mc: [
      ['Why did Nao feel sad?', ['She heard that the station would buy a new clock.', 'She could not find her grandfather.', 'She had to leave her town.', 'She broke the clock by mistake.']],
      ['What did Mr. Kudo do for Nao?', ['He showed her how to fix the clock.', 'He bought a new clock for the station.', 'He told her stories about trains.', 'He closed his shop to help her.']],
      ['What happened on the last day of the month?', ['The clock was put back on the wall.', 'The station was closed.', 'A digital clock was bought.', 'Nao started a new job.']],
    ],
    qa: [
      ['How long has the clock been in Minami Station?', 'It has been there for ninety years.'],
      ["What was Nao's grandfather's job?", 'He was a conductor.'],
      ['How old was Mr. Kudo?', 'He was eighty (years old).'],
    ],
    desc: [
      ['ナオは駅員たちに何を頼みましたか。日本語で書きなさい。', '（新しい時計にするのを）1か月待ってくれること。'],
      ['工藤さんは、直し方を教えるとき、ナオにどんな条件を出しましたか。日本語で書きなさい。', '自分の手を使って直すこと。'],
      ['この経験からナオがわかったことを、日本語で書きなさい。', '守る（残しておく）価値のあるものがあるということ。'],
      ['月の最後の日に、ホームの人々が静かになったのは、なぜだと考えられますか。', '時計の音がまた鳴るのを、聞こうとしていたから。', 'Then the deep, warm sound filled the station again.'],
    ],
  },
  {
    id: 'g3-foodloss', unit: 'g3-u08', grade: 3, title: 'The Bread That Was Left', ja: '残ったパン', genre: '環境・社会', units: ['g3-u07', 'g3-u08', 'g3-u02'],
    notes: { 'throw away': '～を捨てる', waste: '～をむだにする', freezer: '冷凍庫' }, gloss: { left: '残された', last: 'この前の', order: '注文する', matter: '重要である', simple: '簡単な' },
    text: [
      [
        ['Last summer, I worked at a bakery {v:near} my house for three days.', '昨年の夏、私は家の近くのパン屋で3日間働きました。'],
        ['It was part of a job program {f:planned|plan} by our school.', 'それは学校が計画した職場体験の一部でした。'],
        ['*The bread {f:baked|bake} in the morning smelled wonderful, and many people came to buy it.', '朝に焼かれたパンはすばらしい香りで、多くの人が買いに来ました。'],
        ['But at closing time, I was shocked by {o:the bread left on} the shelves.', 'しかし閉店の時間に、私は棚に残されたパンを見てショックを受けました。'],
        ['"What will happen to {r:it|棚に残されたパン}?" I asked.', '「これはどうなるのですか」と私はたずねました。'],
        ['"We have to throw most of it away," the owner said in a {v:sad} voice.', '「ほとんどは捨てなければいけないんだ」と店主は悲しそうな声で言いました。'],
      ],
      [
        ['*That night, I read about food {f:thrown|throw} away in Japan.', 'その夜、私は日本で捨てられる食べ物について読みました。'],
        ['I learned that a lot of {o:food which can_still be eaten} is wasted every day.', 'まだ食べられる多くの食べ物が毎日むだにされていると知りました。'],
        ['I also learned that about {v:half} of it comes from our homes.', 'また、その約半分が家庭から出ていると知りました。'],
        ['It {o:was not_only a problem} for stores.', 'それは店だけの問題ではなかったのです。'],
        ['It was {v:my} problem, too.', '私の問題でもありました。'],
      ],
      [
        ['The next day, I shared an idea with the owner.', '次の日、私は店主にアイデアを伝えました。'],
        ['We made a "Tomorrow Bag."', '私たちは「あしたの袋」を作りました。'],
        ['*It is a bag of bread {f:sold|sell} at a lower price in the evening.', 'それは、夕方に安い値段で売られるパンの袋です。'],
        ['We also put a small card in {r:it|「あしたの袋」}.', '私たちはその中に小さなカードも入れました。'],
        ['The card shows {v:how} to keep bread in the freezer and enjoy it later.', 'カードには、パンを冷凍庫で保存してあとで楽しむ方法が書いてあります。'],
        ['All the bags were sold in an hour!', '袋は1時間ですべて売れました。'],
      ],
      [
        ['The owner {f:has|have} sold Tomorrow Bags every day since then.', '店主はそれ以来、毎日「あしたの袋」を売っています。'],
        ['*A small idea that one person has may not change the world.', '1人が持つ小さなアイデアは、世界を変えないかもしれません。'],
        ['But it can change one shelf in one shop, and I believe that is a good start.', 'でも、1つの店の1つの棚を変えることはできます。私は、それはよい始まりだと信じています。'],
      ],
    ],
    tf: [
      ['筆者は学校の職場体験で、パン屋で3日間働いた。', 1, '第1段落に for three days、a job program planned by our school とある。'],
      ['閉店の時間には、パンはすべて売り切れていた。', 0, '棚に残されたパンを見てショックを受けた。'],
      ['日本でむだになる食べ物の約半分は、家庭から出ている。', 1, 'about half of it comes from our homes とある。'],
      ['「あしたの袋」は、ふつうより高い値段で売られた。', 0, 'at a lower price とあり、安い値段。'],
      ['袋の中には、パンの保存方法を書いたカードが入っている。', 1, 'how to keep bread in the freezer を示すカード。'],
      ['店主は「あしたの袋」を1日だけ売って、やめてしまった。', 0, 'has sold Tomorrow Bags every day since then とある。'],
    ],
    mc: [
      ['Why did the owner speak in a sad voice?', ['Most of the bread had to be thrown away.', 'Many people came to buy bread.', 'The writer was late for work.', 'The bakery was going to close forever.']],
      ['When are Tomorrow Bags sold?', ['In the evening.', 'Early in the morning.', 'Only in summer.', 'At lunch time.']],
      ['What does the writer want to say?', ['A small idea can be a good start.', 'We should not eat bread at night.', 'Only stores can solve the problem.', 'Working at a bakery is too hard.']],
    ],
    qa: [
      ['How long did the writer work at the bakery?', '(He / She worked there) for three days.'],
      ['What did the writer read about that night?', '(He / She read about) food thrown away in Japan.'],
      ['How long did it take to sell all the bags?', 'It took an hour.'],
    ],
    desc: [
      ['筆者が「自分の問題でもある」と考えたのはなぜですか。日本語で書きなさい。', 'むだにされる食べ物の約半分が、家庭から出ていると知ったから。'],
      ['「あしたの袋」とはどのようなものですか。日本語で書きなさい。', '夕方に安い値段で売られる、パンの入った袋。'],
      ['「あしたの袋」に入れたカードには、何が書かれていますか。日本語で書きなさい。', 'パンを冷凍庫で保存して、あとで楽しむ方法。'],
      ['「あしたの袋」という名前には、どのような意味がこめられていると考えられますか。', '今日売れ残ったパンも、保存してあしたからも食べられるという意味。', 'keep bread in the freezer and enjoy it later'],
    ],
  },
  {
    id: 'g3-words', unit: 'g3-u08', grade: 3, title: 'Words Without a Twin', ja: '訳せないことば', genre: 'ことば・異文化', units: ['g3-u05', 'g3-u03', 'g3-u06'],
    notes: { translate: '～を翻訳する', dictionary: '辞書' }, gloss: { mean: '意味する', mind: '心', exact: '正確な', heavy: '重い', twin: 'ふたごの一方', express: '表現する' },
    text: [
      [
        ['"Itadakimasu."', '「いただきます。」'],
        ['Japanese people say this word before every {v:meal}.', '日本人は毎回の食事の前にこのことばを言います。'],
        ['One day, Leo, an exchange student from Brazil, asked me {o:what it means in English}.', 'ある日、ブラジルからの留学生レオが、それは英語でどういう意味かと私にたずねました。'],
        ['*I tried to answer, but I could not find the right word.', '私は答えようとしましたが、ぴったりのことばを見つけられませんでした。'],
        ['"Let\'s eat" was {v:close}, but it was not enough.', '「Let\'s eat」は近いのですが、十分ではありませんでした。'],
      ],
      [
        ['I asked my grandmother {f:to help|help} me.', '私は祖母に、手伝ってくれるように頼みました。'],
        ['"We say it to thank the people who {f:grew|grow} the food and the living things that became {r:it|食べ物}," she said.', '「それは、食べ物を育ててくれた人たちや、食べ物になった生き物に感謝するために言うのよ」と祖母は言いました。'],
        ['I was surprised that such a short word had such a {v:deep} meaning.', 'そんなに短いことばに、そんなに深い意味があることに驚きました。'],
        ['*I said it every day without thinking about why we say it.', '私は、なぜそれを言うのかを考えずに、毎日言っていたのです。'],
      ],
      [
        ['When I {f:told|tell} Leo about this, he became {v:excited}.', 'このことをレオに話すと、彼はわくわくしました。'],
        ['"We have a word like that, too," he said.', '「ぼくたちにもそういうことばがあるよ」と彼は言いました。'],
        ['"It is saudade."', '「saudade（サウダージ）だよ。」'],
        ['"It is the feeling that you have when you miss a person or a place that you {v:love}."', '「それは、大好きな人や場所を恋しく思うときの気持ちなんだ。」'],
        ['Then he {f:looked|look} out of the window, and I {o:understood how he was feeling}.', 'それから彼は窓の外を見ました。私には、彼がどんな気持ちなのかわかりました。'],
      ],
      [
        ['*Some words are difficult to translate because they carry the way people live.', 'ことばの中には、人々の生き方を運んでいるので、翻訳するのが難しいものがあります。'],
        ['So when you find a word like {r:this|人々の生き方を運んでいて、翻訳するのが難しいことば}, don\'t close your dictionary and give up.', 'だから、このようなことばを見つけたとき、辞書を閉じてあきらめないでください。'],
        ['*Ask someone {o:when they use the word} and how they feel.', 'いつそのことばを使い、どんな気持ちになるのか、だれかにたずねてください。'],
        ['It will be the {v:beginning} of a good conversation.', 'それはよい会話の始まりになるでしょう。'],
      ],
    ],
    tf: [
      ['レオはブラジルからの留学生である。', 1, 'an exchange student from Brazil とある。'],
      ['筆者は「いただきます」の意味を、すぐに英語で説明できた。', 0, 'I could not find the right word とある。'],
      ['祖母によると、「いただきます」には感謝の気持ちがこめられている。', 1, 'We say it to thank … とある。'],
      ['筆者は以前から、なぜ「いただきます」と言うのかを毎日考えていた。', 0, 'without thinking about why we say it とある。'],
      ['レオの国のことばには、「いただきます」のように訳しにくいことばはない。', 0, 'saudade ということばを紹介している。'],
      ['筆者は、訳しにくいことばはよい会話のきっかけになると考えている。', 1, 'the beginning of a good conversation とある。'],
    ],
    mc: [
      ['Who helped the writer understand the word "itadakimasu"?', ["The writer's grandmother did.", "Leo's mother did.", 'An English teacher did.', 'A farmer did.']],
      ['What does the word "saudade" express?', ['The feeling of missing someone or some place.', 'The feeling of being hungry.', 'The joy of eating with a family.', 'The surprise of learning a language.']],
      ['What should we do when we find a word that is hard to translate?', ['We should ask someone about it.', 'We should close the dictionary.', 'We should stop using it.', 'We should make a new word.']],
    ],
    qa: [
      ['When do Japanese people say "itadakimasu"?', 'They say it before (every meal / meals).'],
      ['Where is Leo from?', 'He is from Brazil.'],
      ["Did the writer think \"Let's eat\" was enough?", "No, (he / she) didn't."],
    ],
    desc: [
      ['祖母によると、「いただきます」は何に感謝することばですか。日本語で書きなさい。', '食べ物を育てた人々と、食べ物になった生き物。'],
      ['筆者は、訳すのが難しいことばがあるのはなぜだと言っていますか。日本語で書きなさい。', 'そのことばが、人々の生き方を運んでいる（表している）から。'],
      ['筆者は何に驚きましたか。日本語で書きなさい。', 'とても短いことばに、とても深い意味があること。'],
      ['レオが窓の外を見たとき、どのような気持ちだったと考えられますか。', 'ブラジルやそこにいる人たちを、恋しく思う気持ち。', 'the feeling that you have when you miss a person or a place'],
    ],
  },
  {
    id: 'g3-robot', unit: 'g3-u09', grade: 3, title: 'If I Had a Robot Friend', ja: 'もしロボットの友達がいたら', genre: '科学・意見文', units: ['g3-u09', 'g3-u06', 'g3-u04'],
    notes: { 'nursing home': '介護施設', seal: 'アザラシ' }, gloss: { mind: '心', lonely: 'さびしい', hold: '抱く', mean: '意味する', nod: 'うなずく', real: '本物の', wish: '～であればいいのにと思う', battery: '電池' },
    text: [
      [
        ['"I wish I {f:had|have} a robot friend."', '「ロボットの友達がいたらいいのになあ。」'],
        ['I often said this when I was small.', '小さいころ、私はよくこう言っていました。'],
        ['*If I had a robot friend, it {f:would|will} always be kind and never get tired.', 'もしロボットの友達がいたら、いつも親切で、決して疲れないでしょう。'],
        ['It would {o:help me do my homework}, too.', '宿題をするのも手伝ってくれるでしょう。'],
      ],
      [
        ['Last month, I {f:visited|visit} a nursing home as a {v:volunteer}.', '先月、私はボランティアとして介護施設を訪ねました。'],
        ['There I {f:met|meet} a robot that looks like a baby seal.', 'そこで、赤ちゃんアザラシのように見えるロボットに出会いました。'],
        ['When people touch {r:it|赤ちゃんアザラシのようなロボット}, it moves its head and opens its eyes.', '人がさわると、それは頭を動かし、目を開けます。'],
        ['A woman who {v:usually} said nothing held it in her arms and began to sing.', 'ふだんは何も話さない女性が、それを腕に抱いて歌い始めました。'],
        ['*The staff members were {o:so surprised that they stopped} working and listened.', '職員たちはとても驚いて、仕事の手を止めて聞き入りました。'],
      ],
      [
        ['"The robot is wonderful," a staff member told me.', '「このロボットはすばらしいです」と職員の1人が私に言いました。'],
        ['"But it is not the only reason she sang."', '「でも、彼女が歌った理由はそれだけではありません。」'],
        ['*"She sang because we were {v:there} to listen to her."', '「私たちがそこにいて聞いていたから、彼女は歌ったのです。」'],
        ['I thought about {r:those|職員のことば} words for a long time.', '私はそのことばについて長い間考えました。'],
      ],
      [
        ['Robots can make us smile, and they can {v:give} us a chance to talk.', 'ロボットは私たちを笑顔にし、話すきっかけを与えてくれます。'],
        ['*However, if there were no people around us, our {v:songs} would have no listeners.', 'しかし、もし周りに人がいなければ、私たちの歌には聞き手がいないでしょう。'],
        ['Now, if I {f:were|be} asked about a robot friend, I would answer this way.', '今、もしロボットの友達についてきかれたら、私はこう答えるでしょう。'],
        ['"I want a robot that {o:helps me make more friends}."', '「私は、もっと友達を作るのを手伝ってくれるロボットがほしいです。」'],
      ],
    ],
    tf: [
      ['筆者は小さいころ、ロボットの友達がほしいと思っていた。', 1, 'I wish I had a robot friend. とよく言っていた。'],
      ['筆者が出会ったロボットは、赤ちゃんアザラシのように見える。', 1, 'a robot that looks like a baby seal とある。'],
      ['歌い始めた女性は、ふだんからよく話す人だった。', 0, 'A woman who usually said nothing とある。'],
      ['職員は、女性が歌ったのはロボットだけのおかげだと考えている。', 0, 'it is not the only reason she sang とある。'],
      ['職員たちは歌を聞かずに仕事を続けた。', 0, 'they stopped working and listened とある。'],
      ['筆者は今、友達を作るのを手伝ってくれるロボットがほしいと考えている。', 1, '最後の文に書かれている。'],
    ],
    mc: [
      ['What does the robot do when people touch it?', ['It moves its head and opens its eyes.', 'It sings a song.', 'It says hello.', 'It walks around the room.']],
      ['Why did the staff members stop working?', ["They were surprised by the woman's singing.", 'The robot stopped moving.', 'It was time to go home.', 'The writer asked them a question.']],
      ['What does the writer think about robots now?', ['Robots can help people connect with each other.', 'Robots are better than human friends.', 'Robots should do all our homework.', 'Robots are dangerous for old people.']],
    ],
    qa: [
      ['When did the writer visit the nursing home?', '(He / She visited it) last month.'],
      ['What did the woman do when she held the robot?', 'She began to sing.'],
      ['Did the staff members listen to the song?', 'Yes, they did.'],
    ],
    desc: [
      ['職員は、女性が歌ったのはなぜだと言っていますか。日本語で書きなさい。', '（ロボットのほかに、）自分たちがそこにいて、歌を聞いていたから。'],
      ['筆者が今ほしいと思っているのは、どのようなロボットですか。日本語で書きなさい。', 'もっと友達を作るのを手伝ってくれるロボット。'],
      ['筆者は、もし周りに人がいなければどうなると言っていますか。日本語で書きなさい。', '私たちの歌に聞き手がいなくなる。'],
      ['ロボットの友達についての筆者の考えが、小さいころと変わったのは、なぜだと考えられますか。', '老人ホームで、聞いてくれる人がいることの大切さに気づいたから。', 'She sang because we were there to listen to her.'],
    ],
  },
];
