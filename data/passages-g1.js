// 中1の単元別の長文（書き下ろし）。書き方は src/core/dsl.js の先頭を参照。
import { readPassages } from '../src/core/dsl.js';

export const G1 = readPassages(`
@g1-u01
# 1 :: Hello, Class! :: クラスのみなさん、こんにちは :: 自己紹介 ::
Hello, class. :: こんにちは、クラスのみなさん。
I {f:am|be} Lisa Brown. :: 私はリサ・ブラウンです。
I am {v:from} Canada. :: 私はカナダ出身です。
*I am not from America. :: 私はアメリカ出身ではありません。
I am thirteen {v:years} old. :: 私は13歳です。

You {f:are|be} Ken. :: あなたはケンですね。
{o:are you a tennis} player, Ken? :: ケン、あなたはテニスの選手ですか。
Oh, {r:you|ケン} are a soccer player. :: ああ、あなたはサッカーの選手なんですね。
I am a tennis {v:player}. :: 私はテニスの選手です。
*I am not a good singer, but I am a good dancer. :: 私は歌がじょうずではありませんが、ダンスはじょうずです。
{o:I am in Class B}. :: 私はB組です。
Are you in {v:Class} B, too? :: あなたもB組ですか。
○ リサはカナダの出身である。 :: I am from Canada. とある。
× リサは12歳である。 :: thirteen とあり、13歳。
× ケンはテニスの選手である。 :: ケンはサッカーの選手。
○ リサはダンスがじょうずである。 :: I am a good dancer. とある。
? リサは何の選手ですか。 :: テニス / サッカー / 野球 / バスケットボール
? リサについて、本文に書かれていないことはどれですか。 :: 好きな食べ物 / 年齢 / 出身の国 / 名前
Q Lisa, are you from America? :: No, I am not.
Q Ken, are you a soccer player? :: Yes, I am.
J リサが、じょうずではないと言っていることは何ですか。 :: 歌（を歌うこと）。

# 2 :: I Am Not a Student :: 私は生徒ではありません :: 物語 ::
Hello. :: こんにちは。
I am {v:new} in Midori Town. :: 私はみどり町に来たばかりです。
You are a student at Midori Junior High School. :: あなたはみどり中学校の生徒ですね。
{f:Are|Be} you hungry? :: おなかがすいていますか。
*You are not hungry, but you are tired. :: おなかはすいていないけれど、つかれているのですね。
I am not {v:tired}. :: 私はつかれていません。

I am small and {v:white}. :: 私は小さくて白いです。
I am two {v:years} old. :: 私は2歳です。
{o:I am not a student}. :: 私は生徒ではありません。
I {f:am|be} not a teacher. :: 私は先生でもありません。
Am I a dog? :: 私は犬でしょうか。
*No, I am not a dog. :: いいえ、私は犬ではありません。
{o:I am a white cat}! :: 私は白いねこです。
And {r:you|みどり中学校の生徒} are my friend. :: そしてあなたは私の友達です。
○ 「私」は小さくて白い。 :: I am small and white. とある。
× 「私」は12歳である。 :: two years old とあり、2歳。
× 「私」はとてもつかれている。 :: I am not tired. とある。
○ 「あなた」はみどり中学校の生徒である。 :: You are a student at Midori Junior High School. とある。
? 「私」はだれ（何）ですか。 :: ねこ / 犬 / 先生 / 生徒
? 「あなた」は今、どのような様子ですか。 :: つかれている / おなかがすいている / 怒っている / 悲しんでいる
Q White cat, are you two years old? :: Yes, I am.
Q White cat, are you a teacher? :: No, I am not.
J 「私」は、「あなた」を自分の何だと言っていますか。 :: 友達。

# 3 :: You Are a Star :: あなたはスター :: 手紙 ::
Dear Yuna, :: ユナさんへ
{o:you are a great singer}. :: あなたはすばらしい歌手です。
I {f:am|be} your fan. :: 私はあなたのファンです。
I am Emi, and I am {v:twelve}. :: 私はエミで、12歳です。
I am {v:from} Aomori. :: 私は青森の出身です。
Are {r:you|ユナ} from Aomori, too? :: あなたも青森の出身ですか。

*I am a singer in the school chorus. :: 私は学校の合唱部で歌っています。
I am not a {v:good} singer, and I am sad. :: 私は歌がじょうずではなくて、悲しいです。
But you {f:are|be} my star. :: でも、あなたは私のスターです。
*You are always kind and strong. :: あなたはいつも親切で強いです。
Are you {v:busy} now? :: 今、おいそがしいですか。
{o:I am not busy on} Sundays. :: 私は日曜日はいそがしくありません。
Your fan, Emi :: あなたのファン　エミより
○ エミは12歳である。 :: I am twelve. とある。
× エミは、自分は歌がじょうずだと思っている。 :: I am not a good singer とある。
○ エミはユナのファンである。 :: I am your fan. とある。
× エミは日曜日にいそがしい。 :: I am not busy on Sundays. とある。
? エミはどこの出身ですか。 :: 青森 / 秋田 / 大阪 / 東京
? エミはユナのことを、どのような人だと言っていますか。 :: いつも親切で強い人 / いつもいそがしい人 / 背が高い人 / 若い先生
Q Emi, are you from Aomori? :: Yes, I am.
Q Emi, are you busy on Sundays? :: No, I am not.
J エミが悲しいと言っているのは、なぜですか。 :: 歌がじょうずではないから。

# 4 :: Good Friends :: よい友達 :: 会話 ::
Taku: Hi, I {f:am|be} Taku. :: タク：やあ、ぼくはタクです。
Taku: {o:are you a new student}? :: タク：きみは新しい生徒ですか。

Ben: Yes, I am. :: ベン：はい、そうです。
Ben: I am Ben, and I am from {v:Australia}. :: ベン：ぼくはベンで、オーストラリアの出身です。
Ben: Are you in the {v:music} club, Taku? :: ベン：タク、きみは音楽部に入っていますか。

Taku: No, I am not. :: タク：いいえ、入っていません。
Taku: {o:I am in the art} club. :: タク：ぼくは美術部です。
Taku: Are {r:you|ベン} a guitar player? :: タク：きみはギターをひくのですか。

Ben: Yes, but I am not a very {v:good} player. :: ベン：はい、でもあまりじょうずではありません。
Ben: I am a little {v:nervous} today. :: ベン：今日は少し緊張しています。

Taku: You {f:are|be} OK, Ben. :: タク：だいじょうぶですよ、ベン。
*Taku: You are not alone. :: タク：きみはひとりではありません。
*Taku: I am your friend now. :: タク：ぼくはもうきみの友達です。
○ ベンは新しい生徒である。 :: 「新しい生徒ですか」に Yes, I am. と答えている。
× タクは音楽部に入っている。 :: タクは美術部。
○ ベンはギターをひく。 :: 「ギターをひくのですか」に Yes と答えている。
× ベンは、自分はギターがとてもじょうずだと言っている。 :: not a very good player とある。
? ベンはどこの出身ですか。 :: オーストラリア / アメリカ / カナダ / イギリス
? ベンは今日、どのような気持ちですか。 :: 少し緊張している / とても怒っている / とてもねむい / たいくつしている
Q Taku, are you in the art club? :: Yes, I am.
Q Ben, are you from Canada? :: No, I am not.
J タクは最後に、ベンに何と言ってはげましていますか。「〜ではない。」の形で書きなさい。 :: ひとりではない。
J タクの最後の言葉を聞いて、ベンはどのような気持ちになったと考えられますか。 :: （例）ほっとした。うれしくなった。 :: You are not alone. I am your friend now.
! nervous=緊張して; alone=ひとりで

@g1-u02
# 1 :: This Is My Room :: これは私の部屋です :: 紹介 ::
Hello, I {f:am|be} Mika. :: こんにちは、私はミカです。
This {f:is|be} my room. :: これは私の部屋です。
{o:this is my new desk}. :: これは私の新しいつくえです。
*That is my old piano. :: あれは私の古いピアノです。
I am a piano {v:player}. :: 私はピアノをひきます。

What is this? :: これは何でしょう。
{r:It|ミカが「これは何でしょう」とたずねているもの（ギターケース）} is a black {v:box}, but it is not a hat box. :: それは黒い箱ですが、ぼうしの箱ではありません。
{o:it is a guitar case}. :: それはギターケースです。
Is that a {v:clock}? :: あれは時計ですか。
*No, it is not a clock. :: いいえ、それは時計ではありません。
It is a round {v:mirror}. :: それは丸い鏡です。
This is a small room, but I am {v:happy} in my room. :: ここは小さな部屋ですが、私は自分の部屋で幸せです。
○ ミカのつくえは新しい。 :: This is my new desk. とある。
× ミカのピアノは新しい。 :: That is my old piano. とあり、古い。
× 黒い箱はぼうしの箱である。 :: ギターケース。
× ミカの部屋は大きい。 :: This is a small room とあり、小さい。
? 丸いものは何ですか。 :: 鏡 / 時計 / つくえ / 箱
? 黒い箱は何のためのものですか。 :: ギター / ぼうし / ピアノ / 時計
Q Is the piano old? :: Yes, it is.
Q What is the black box? :: It is a guitar case.
J ミカは自分の部屋についてどう思っていますか。 :: 小さいが、自分の部屋で幸せだと思っている。
! mirror=鏡; case=ケース

# 2 :: What Is That? :: あれは何ですか :: 会話 ::
Anna: Is that a temple? :: アンナ：あれはお寺ですか。

Riku: No, it {f:is|be} not. :: リク：いいえ、ちがいます。
Riku: {o:that is an old castle}. :: リク：あれは古いお城です。

Anna: It is very {v:big}. :: アンナ：とても大きいですね。
Anna: {o:what is this small} house? :: アンナ：この小さな家は何ですか。

Riku: {r:It|小さな家} is a tea {v:house}. :: リク：それは茶室です。
Riku: Are you {v:thirsty}? :: リク：のどがかわいていますか。

Anna: Yes, I {f:am|be}. :: アンナ：はい。
Anna: Is this green {v:water}? :: アンナ：これは緑色の水ですか。

Riku: No, it is Japanese tea. :: リク：いいえ、日本のお茶です。
Riku: This is a rice {v:cake}. :: リク：これはおもちです。

Anna: This is not sweet, but it is good. :: アンナ：これはあまくないけれど、おいしいです。
*Anna: This is a wonderful town. :: アンナ：ここはすばらしい町です。
*Anna: It is a nice day, too. :: アンナ：いい天気の日でもあります。
× 古い建物はお寺である。 :: That is an old castle. とあり、お城。
○ 小さな家は茶室である。 :: It is a tea house. とある。
○ アンナはのどがかわいている。 :: Are you thirsty? に Yes と答えている。
× アンナが見た緑色のものは水である。 :: 日本のお茶。
? アンナが最初に見たものは何でしたか。 :: お城 / お寺 / 学校 / 駅
? アンナは、食べたものについて何と言っていますか。 :: あまくないがおいしい / あまくておいしい / とても大きい / 緑色できれいだ
Q Is that a temple? :: No, it is not.
Q What is the small house? :: It is a tea house.
J アンナは、この町をどのような町だと言っていますか。 :: すばらしい町。
! temple=寺; castle=城; thirsty=のどがかわいた

# 3 :: A Strange Animal :: ふしぎな動物 :: クイズ ::
What is this? :: これは何でしょう。
{o:this is not a fish}, but it is a good swimmer. :: これは魚ではありませんが、泳ぎがじょうずです。
*It is a bird, but it is not a good flyer. :: それは鳥ですが、飛ぶのはじょうずではありません。
It {f:is|be} black and {v:white}. :: それは黒と白です。
It is a {v:penguin}! :: それはペンギンです。

What is that? :: あれは何でしょう。
{o:that is a tall animal} from Africa. :: あれはアフリカの背の高い動物です。
Is {r:it|アフリカの背の高い動物} an elephant? :: それはゾウですか。
No, it {f:is|be} not. :: いいえ、ちがいます。
Its {v:neck} is very long. :: その首はとても長いです。
It is a {v:giraffe}. :: それはキリンです。

Now, what {f:am|be} I? :: さて、私は何でしょう。
*I am not a bird or a fish. :: 私は鳥でも魚でもありません。
I am a zoo guide! :: 私は動物園のガイドです。
○ 最初の動物は、泳ぎがじょうずである。 :: it is a good swimmer とある。
× 最初の動物は、飛ぶのがじょうずである。 :: it is not a good flyer とある。
× 2番目の動物はゾウである。 :: キリン。
○ 2番目の動物はアフリカの動物である。 :: a tall animal from Africa とある。
? 最初の動物は何色ですか。 :: 黒と白 / 黒と黄色 / 青と白 / 茶色
? 「私」はだれですか。 :: 動物園のガイド / ペンギン / キリン / 学校の先生
Q Is the penguin a bird? :: Yes, it is.
Q What is the tall animal? :: It is a giraffe.
J キリンの首は、どのようだと書かれていますか。 :: とても長い。
! flyer=飛ぶもの; neck=首; giraffe=キリン

# 4 :: My Lunch Box :: 私のお弁当 :: 会話 ::
Emma: What {f:is|be} that, Yuki? :: エマ：ユキ、それは何ですか。

Yuki: {o:this is my lunch box}. :: ユキ：これは私のお弁当箱です。

Emma: It is very {v:cute}. :: エマ：とてもかわいいですね。
Emma: What is this {v:yellow} food? :: エマ：この黄色い食べ物は何ですか。

Yuki: {r:It|黄色い食べ物} is an {v:egg} roll. :: ユキ：それは卵焼きです。

Emma: Is this a flower? :: エマ：これは花ですか。

Yuki: No, it is not a real {v:flower}. :: ユキ：いいえ、本物の花ではありません。
Yuki: It is a carrot. :: ユキ：それはニンジンです。
Yuki: Is that your {v:lunch}, Emma? :: ユキ：エマ、それはあなたの昼食ですか。

Emma: Yes, {o:it is a tomato sandwich}. :: エマ：はい、トマトのサンドイッチです。

*Yuki: It is a very big sandwich. :: ユキ：とても大きなサンドイッチですね。

*Emma: Yes, it is, and I am a very hungry girl today! :: エマ：ええ、それに今日の私はとてもおなかがすいた女の子なんです。
Emma: I {f:am|be} ready! :: エマ：準備はできています。
○ ユキのお弁当には卵焼きが入っている。 :: It is an egg roll. とある。
× ユキのお弁当には本物の花が入っている。 :: 花の形のニンジン。
○ エマの昼食はトマトのサンドイッチである。 :: it is a tomato sandwich とある。
× エマはおなかがすいていない。 :: I am a very hungry girl とある。
? 花のように見えたものは何ですか。 :: ニンジン / トマト / 卵 / リンゴ
? エマはユキのお弁当箱を見て、何と言っていますか。 :: とてもかわいい / とても大きい / とても古い / とても重い
Q What is the yellow food? :: It is an egg roll.
Q Is Emma's lunch a sandwich? :: Yes, it is.
J エマのサンドイッチは、どのようなサンドイッチですか。 :: 大きなトマトのサンドイッチ。
! real=本物の

@g1-u03
# 1 :: My Family Photo :: 家族の写真 :: 紹介 :: g1-u02
This is my family photo. :: これは私の家族の写真です。
This is my {v:father}, Kenji. :: これは父のケンジです。
{o:he is a bus driver}. :: 彼はバスの運転手です。
He {f:is|be} tall and kind. :: 彼は背が高くて親切です。
*This is my mother, and she is an English teacher. :: これは母で、英語の先生です。
{r:Her|母（の）} {v:name} is Yoko. :: 彼女の名前はヨウコです。

Who is this little boy? :: この小さな男の子はだれでしょう。
He is my {v:brother}, Sora. :: 彼は弟のソラです。
He is five years {v:old}. :: 彼は5歳です。
*He is not a student, but his school bag is ready. :: 彼は生徒ではありませんが、通学かばんは準備ができています。
Is that a white {v:dog}? :: あれは白い犬ですか。
No, {o:that is not a dog}. :: いいえ、あれは犬ではありません。
It is my grandfather in a white sweater! :: それは白いセーターを着た祖父です。
I {f:am|be} happy with my family. :: 私は家族といて幸せです。
○ 筆者の父はバスの運転手である。 :: He is a bus driver. とある。
× 筆者の母は音楽の先生である。 :: 英語の先生。
× ソラは小学生である。 :: He is not a student とある。
× 写真には白い犬が写っている。 :: 白いセーターを着た祖父だった。
? Who is Yoko? :: She is a teacher. / She is a student. / She is a doctor. / She is a bus driver.
? ソラは何歳ですか。 :: 5歳 / 3歳 / 10歳 / 15歳
Q Is Kenji tall? :: Yes, he is.
Q Who is Sora? :: He is the writer's brother.
J 白い犬のように見えたものは、本当は何でしたか。 :: 白いセーターを着た祖父。
J ソラのかばんがもう用意してあるのは、なぜだと考えられますか。 :: （例）学校に行くのを楽しみにしているから。 :: He is not a student, but his school bag is ready.
! photo=写真; sweater=セーター

# 2 :: Who Is She? :: 彼女はだれですか :: 会話 :: g1-u02
Leo: Who {f:is|be} that woman, Aya? :: レオ：アヤ、あの女性はだれですか。

Aya: {o:she is the music teacher}. :: アヤ：彼女は私たちの音楽の先生です。
Aya: {r:Her|音楽の先生（の）} name is Ms. Kato. :: アヤ：名前は加藤先生です。

Leo: Is she from Tokyo? :: レオ：東京の出身ですか。

Aya: No, she is {v:from} Okinawa. :: アヤ：いいえ、沖縄の出身です。
Aya: She is a good {v:singer}. :: アヤ：歌がじょうずです。

Leo: Is that man a teacher, too? :: レオ：あの男性も先生ですか。

Aya: No, {o:he is not a teacher}. :: アヤ：いいえ、先生ではありません。
Aya: He is Mr. Kato, and he is a {v:doctor}. :: アヤ：加藤さんで、お医者さんです。
Aya: He is her {v:husband}. :: アヤ：彼女の夫です。

*Leo: His bag is very big and old. :: レオ：彼のかばんはとても大きくて古いですね。

*Aya: It is not his bag, but it is her guitar case. :: アヤ：それは彼のかばんではなくて、彼女のギターケースです。
Aya: You {f:are|be} funny, Leo! :: アヤ：あなたはおもしろいですね、レオ。
○ 加藤先生は音楽の先生である。 :: She is the music teacher. とある。
× 加藤先生は東京の出身である。 :: 沖縄の出身。
○ 加藤先生の夫は医者である。 :: he is a doctor とある。
× 男性が持っているのは、男性のかばんである。 :: 加藤先生のギターケース。
? Who is the man? :: He is a doctor. / He is a music teacher. / He is a student. / He is a police officer.
? What is the big bag? :: It is a guitar case. / It is a school bag. / It is a lunch box. / It is a piano.
Q Is Ms. Kato from Okinawa? :: Yes, she is.
Q Is Mr. Kato a teacher? :: No, he is not.
J 加藤先生について、アヤが話していることを2つ書きなさい（先生であること以外）。 :: （例）沖縄の出身であること。歌がじょうずであること。
J アヤがレオに "You are funny" と言ったのは、なぜだと考えられますか。 :: レオが、ギターケースをかばんだと思っていたから。 :: It is not his bag, but it is her guitar case.
! husband=夫

# 3 :: A Boy from Kenya :: ケニアから来た男の子 :: 人物紹介 ::
This {f:is|be} David. :: こちらはデイビッドです。
He is my classmate, and {o:he is from Kenya}. :: 彼は私のクラスメートで、ケニアの出身です。
*He is not a fast runner, but he is a great cook. :: 彼は走るのは速くありませんが、料理がとてもじょうずです。
{r:His|デイビッドの} curry is hot and {v:delicious}. :: 彼のカレーは、からくておいしいです。

Who is that {v:girl} with David? :: デイビッドといっしょにいるあの女の子はだれでしょう。
Is she his {v:sister}? :: 彼女は彼の妹ですか。
Yes, she is. :: はい、そうです。
Her name is Grace, and she {f:is|be} nine years old. :: 彼女の名前はグレースで、9歳です。
{o:she is a fast runner}. :: 彼女は走るのが速いです。
*Her dream is a gold medal at the Olympics. :: 彼女の夢はオリンピックの金メダルです。
Today is {v:Sunday}, and the park is quiet. :: 今日は日曜日で、公園は静かです。
David is under a tree, but Grace is not {v:there}. :: デイビッドは木の下にいますが、グレースはそこにいません。
She is on the track! :: 彼女はトラックの上にいます。
○ デイビッドはケニアの出身である。 :: he is from Kenya とある。
× デイビッドは走るのが速い。 :: He is not a fast runner とある。
○ グレースは9歳である。 :: she is nine years old とある。
× グレースは木の下にいる。 :: 木の下にいるのはデイビッド。
? Who is Grace? :: She is David's sister. / She is David's mother. / She is David's teacher. / She is David's classmate.
? What is hot and delicious? :: David's curry. / Grace's curry. / David's tea. / Grace's cake.
Q Is Grace a fast runner? :: Yes, she is.
Q Is David from America? :: No, he is not.
J グレースの夢は何ですか。 :: オリンピックの金メダル。
J グレースは今、何をしていると考えられますか。 :: 走る練習。 :: She is a fast runner. / She is on the track!
! track=（競走用の）トラック; medal=メダル
~ hot=からい; great=すばらしい

# 4 :: The Man in the Library :: 図書館の男性 :: 物語 ::
Who {f:is|be} that old man? :: あのお年寄りの男性はだれでしょう。
{o:he is always in the library}. :: 彼はいつも図書館にいます。
He is {v:tall}, and his hair is white. :: 彼は背が高くて、髪は白いです。
*He is not a teacher, and he is not a student. :: 彼は先生ではなく、生徒でもありません。
His {v:bag} is very old. :: 彼のかばんはとても古いです。
Is {r:he|（図書館にいる）お年寄りの男性} a doctor? :: 彼は医者ですか。

"Excuse me. :: 「すみません。
{o:are you a writer}?" :: あなたは作家ですか。」
"No, I {f:am|be} not. :: 「いいえ、ちがいます。
I am a {v:clown}." :: 私はピエロです。」
A clown? :: ピエロですって。
His nose is not {v:red} now, but his big shoes are in the bag! :: 今、彼の鼻は赤くありませんが、大きなくつがかばんの中にあります。
*He is a clown at the children's hospital. :: 彼は子ども病院のピエロなのです。
He is my hero. :: 彼は私のヒーローです。
○ 男性の髪は白い。 :: his hair is white とある。
× 男性は作家である。 :: ピエロ（clown）。
× 男性のかばんは新しい。 :: His bag is very old. とある。
○ かばんの中には大きなくつが入っている。 :: his big shoes are in the bag とある。
? Who is the old man? :: He is a clown. / He is a teacher. / He is a writer. / He is a doctor.
? What is white? :: The man's hair. / The man's nose. / The man's bag. / The man's shoes.
Q Is the man tall? :: Yes, he is.
Q Is his bag new? :: No, it is not.
J 男性は、どこでピエロをしていますか。 :: 子ども病院。
J 筆者が男性を "my hero" と言っているのは、なぜだと考えられますか。 :: （例）病気の子どもたちを笑顔にしているから。 :: He is a clown at the children's hospital.
! clown=ピエロ; hospital=病院

@g1-u04
# 1 :: My Sunday :: 私の日曜日 :: 日常 :: g1-u02
I {o:do not like Mondays}, but I like Sundays. :: 私は月曜日は好きではありませんが、日曜日は好きです。
On Sundays, I get up at {v:seven}. :: 日曜日、私は7時に起きます。
I {v:eat} breakfast with my family. :: 家族といっしょに朝食を食べます。
*Then I walk to the park with my dog, Pochi. :: それから、犬のポチと公園まで歩きます。
{r:It|公園} {f:is|be} a big park. :: そこは大きな公園です。

*In the afternoon, I play the guitar in my room. :: 午後は、部屋でギターをひきます。
I have a good guitar, but I {f:am|be} not a good player. :: よいギターを持っていますが、ひくのはじょうずではありません。
My dog {f:is|be} my good friend. :: 犬は私のよい友達です。
I do not {v:watch} TV on Sundays. :: 日曜日はテレビを見ません。
I read a {v:book} at night. :: 夜は本を読みます。

{o:what do you do on} Sundays? :: あなたは日曜日に何をしますか。
Do you {v:study} English? :: 英語を勉強しますか。
○ 筆者は日曜日が好きである。 :: I like Sundays とある。
× 筆者は日曜日、8時に起きる。 :: at seven とあり、7時。
○ 筆者は午後、ギターをひく。 :: In the afternoon, I play the guitar とある。
× 筆者は日曜日の夜、テレビを見る。 :: 夜は本を読み、テレビは見ない。
? What is Pochi? :: It is a dog. / It is a cat. / It is a park. / It is a guitar.
? 筆者は夜に何をしますか。 :: 本を読む / テレビを見る / 公園へ行く / 英語を勉強する
Q Writer, do you watch TV on Sundays? :: No, I do not.
Q Is the park big? :: Yes, it is.
J 筆者は、日曜日の朝食のあと何をしますか。 :: 犬のポチと公園まで歩く。

# 2 :: A New Friend Online :: 画面の向こうの新しい友達 :: 会話 :: g1-u01
Mei: Hi, I {f:am|be} Mei. :: メイ：こんにちは、私はメイです。
Mei: I live in {v:Singapore}. :: メイ：シンガポールに住んでいます。

Haru: Hello, Mei. :: ハル：こんにちは、メイ。
Haru: I live in Sapporo, and I {o:play in the school band}. :: ハル：ぼくは札幌に住んでいて、学校の吹奏楽部で演奏しています。

Mei: That is nice. :: メイ：いいですね。
Mei: {o:do you like snow}, Haru? :: メイ：ハル、雪は好きですか。

Haru: Yes, I do. :: ハル：はい、好きです。
Haru: I {v:ski} in winter. :: ハル：冬にはスキーをします。
Haru: Do you have {r:it|雪} in your country? :: ハル：あなたの国に雪はありますか。

Mei: No, but I {v:swim} in the sea every day. :: メイ：いいえ、でも私は毎日海で泳ぎます。
*Mei: I do not have a winter coat. :: メイ：私は冬のコートを持っていません。

Haru: What do you {v:eat} for breakfast? :: ハル：朝食に何を食べますか。

Mei: I eat toast with egg. :: メイ：卵をつけたトーストを食べます。
*Mei: I drink sweet coffee, too. :: メイ：あまいコーヒーも飲みます。
Mei: It {f:is|be} very good. :: メイ：とてもおいしいです。
○ メイはシンガポールに住んでいる。 :: I live in Singapore. とある。
× ハルは雪が好きではない。 :: Yes, I do. と答えている。
× メイは冬のコートを持っている。 :: I do not have a winter coat. とある。
○ メイは毎日海で泳ぐ。 :: I swim in the sea every day とある。
? ハルは学校で何をしていますか。 :: 吹奏楽部で演奏している / スキー部に入っている / 水泳部に入っている / 料理をしている
? メイの朝食はどれですか。 :: 卵をつけたトーストとあまいコーヒー / ごはんとみそしる / くだものと牛乳 / カレーと水
Q Mei, do you live in Sapporo? :: No, I do not.
Q Haru, do you ski in winter? :: Yes, I do.
J メイの国について、雪の話からわかることを書きなさい。 :: メイの国（シンガポール）では雪が降らないこと。
! toast=トースト; coat=コート
~ eat=食べる

# 3 :: I Want a Robot :: ロボットがほしい :: 作文 :: g1-u02
I {f:am|be} a very busy student. :: 私はとてもいそがしい生徒です。
I {v:get} up at six, and I run in the park. :: 6時に起きて、公園を走ります。
I go to school by {v:bus}. :: バスで学校へ行きます。
I {o:practice soccer after school}. :: 放課後はサッカーを練習します。
*I do my homework after dinner, and then I sleep. :: 夕食のあとに宿題をして、それから寝ます。

So I {o:want a robot for my} birthday. :: だから、誕生日にロボットがほしいです。
{r:It|ロボット} is not a toy {v:robot}. :: それはおもちゃのロボットではありません。
I want a smart robot. :: かしこいロボットがほしいのです。
"Robot, I {v:need} my soccer shoes." :: 「ロボット、サッカーシューズがいるんだ。」
"Yes, this {f:is|be} your soccer bag." :: 「はい、これがあなたのサッカーバッグです。」
*"Do you know my homework, too?" :: 「ぼくの宿題もわかる？」
"No, I do not. :: 「いいえ、わかりません。
That is your {v:job}!" :: それはあなたの仕事です。」
○ 筆者は朝、公園を走る。 :: I run in the park とある。
× 筆者は自転車で学校へ行く。 :: by bus とあり、バス。
× 筆者は、おもちゃのロボットをほしがっている。 :: not a toy robot とある。
○ ロボットは、宿題は筆者の仕事だと言っている。 :: That is your job! とある。
? 筆者は放課後に何をしますか。 :: サッカーを練習する / 公園を走る / 宿題をする / ロボットを作る
? 筆者はどんなロボットがほしいのですか。 :: かしこいロボット / 小さなロボット / 強いロボット / 古いロボット
Q Robot, do you know the homework? :: No, I do not.
Q Writer, do you get up at six? :: Yes, I do.
J 筆者がロボットをほしがっているのは、なぜですか。 :: とてもいそがしいから。
! toy=おもちゃ; smart=かしこい

# 4 :: At the Flea Market :: フリーマーケットで :: 会話 :: g1-u02
Woman: Hello. :: 女性：こんにちは。
Woman: Do you {o:want an old camera}? :: 女性：古いカメラはいかがですか。

Jun: No, I {v:have} a camera. :: ジュン：いいえ、カメラは持っています。
Jun: {o:what is this small box}? :: ジュン：この小さな箱は何ですか。

Woman: {r:It|小さな箱} {f:is|be} a music box. :: 女性：それはオルゴールです。

Jun: Oh, I {v:know} this song. :: ジュン：ああ、この歌を知っています。
*Jun: My grandmother and I sing it in the car. :: ジュン：祖母とぼくは、車の中でそれを歌います。
Jun: Is it one hundred yen? :: ジュン：100円ですか。

Woman: No, it is five hundred {v:yen}. :: 女性：いいえ、500円です。

Jun: I {f:am|be} sorry. :: ジュン：すみません。
Jun: I do not have five hundred yen. :: ジュン：500円は持っていません。
Jun: I have three hundred yen and this comic {v:book}. :: ジュン：300円とこのまんが本を持っています。

Woman: I love comics! :: 女性：まんがは大好きです。
*Woman: You {f:are|be} a good boy, and this is your music box now. :: 女性：あなたはいい子ですね、これはもうあなたのオルゴールですよ。
× ジュンは古いカメラを買った。 :: カメラは持っていると断った。
○ 小さな箱はオルゴールである。 :: It is a music box. とある。
× ジュンは500円を持っていた。 :: I do not have five hundred yen. とある。
○ 女性はまんがが大好きである。 :: I love comics! とある。
? ジュンは、オルゴールの歌をどこで歌いますか。 :: 車の中 / 学校 / 公園 / 自分の部屋
? ジュンが持っていたものはどれですか。 :: 300円とまんが本 / 500円と本 / 300円とオルゴール / 500円とカメラ
Q What is the small box? :: It is a music box.
Q Jun, do you know the song? :: Yes, I do.
J ジュンは、500円のかわりに何を出しましたか。 :: 300円とまんが本。
J 最後に、女性が品物をジュンにゆずったのは、なぜだと考えられますか。 :: 大好きなまんが本をもらえるのが、うれしかったから。 :: I love comics!
! comic=まんが

@g1-u05
# 1 :: Two Dogs and Three Cats :: 2ひきの犬と3びきのねこ :: 日常 :: g1-u04
I live with two {f:dogs|dog} and three cats. :: 私は2ひきの犬と3びきのねこと暮らしています。
My dogs are Max and Coco. :: 犬はマックスとココです。
They are big, but they {o:are not very strong}. :: 彼らは大きいですが、あまり強くありません。
*My cats are small, but they are the kings of the house. :: ねこたちは小さいですが、家の王様です。
At night, I have five animals on my {v:bed}. :: 夜、私のベッドには5ひきの動物がいます。
I do not have any {v:space}! :: 私の場所がありません。

*Every morning, we walk to the park with some friends. :: 毎朝、私たちは何人かの友達と公園まで歩きます。
These {f:friends|friend} have dogs, too. :: この友達も犬を飼っています。
{r:Their|友達の} dogs are small and fast. :: 彼らの犬は小さくて、足が速いです。
The dogs {v:run}, and we talk. :: 犬たちは走り、私たちは話します。
We {o:drink a cup of tea} under the trees. :: 私たちは木の下でお茶を1杯飲みます。
Do you have any {v:pets}? :: あなたはペットを飼っていますか。
Pets are good friends. :: ペットはよい友達です。
○ 筆者は犬を2ひき飼っている。 :: two dogs とある。
× マックスとココはねこである。 :: 犬。
× 夜、ベッドには3びきの動物がいる。 :: five animals とあり、5ひき。
○ 公園で会う友達も犬を飼っている。 :: These friends have dogs, too. とある。
? What are Max and Coco? :: They are dogs. / They are cats. / They are birds. / They are friends from school.
? 筆者は、ねこを何にたとえていますか。 :: 家の王様 / 家の先生 / 赤ちゃん / 小さな犬
Q Are Max and Coco big? :: Yes, they are.
Q Are the cats big? :: No, they are not.
J 筆者と友達は、木の下で何をしますか。 :: お茶を1杯飲む。
! king=王; space=場所

# 2 :: Our School Garden :: 学校の菜園 :: 学校生活 :: g1-u04
We {f:are|be} in the garden club. :: 私たちは園芸部です。
We have ten {f:members|member} in our club. :: 部員は10人です。
We {o:grow a lot of vegetables}. :: 私たちはたくさんの野菜を育てています。
These are tomatoes, and those are potatoes. :: これらはトマトで、あれらはジャガイモです。
*We do not have any flowers now, but we want some roses. :: 今は花がありませんが、バラがほしいです。

The {v:children} from the kindergarten are our friends. :: 幼稚園の子どもたちは私たちの友達です。
{r:They|幼稚園の子どもたち} {v:come} to our garden on Fridays. :: 彼らは金曜日に私たちの菜園に来ます。
"Are {o:these red_tomatoes sweet}?" :: 「この赤いトマトはあまいの？」
"Yes, they are {v:sweet}." :: 「うん、あまいよ。」
*They eat many tomatoes, and their {v:faces} are red, too. :: 彼らはトマトをたくさん食べ、その顔も赤くなります。
Then they wash their {v:hands} and sing some songs. :: それから手を洗って、歌を何曲か歌います。
We love Fridays. :: 私たちは金曜日が大好きです。
○ 園芸部の部員は10人である。 :: We have ten members とある。
× 菜園には今、バラがある。 :: 花はなく、バラがほしいと言っている。
○ 幼稚園の子どもたちは金曜日に来る。 :: on Fridays とある。
× 子どもたちは、トマトが好きではない。 :: たくさん食べている。
? What are the red vegetables? :: They are tomatoes. / They are potatoes. / They are roses. / They are carrots.
? 園芸部員がほしいと言っているものは何ですか。 :: バラ / ジャガイモ / トマト / リンゴ
Q Are the tomatoes sweet? :: Yes, they are.
Q Do the students have any flowers now? :: No, they do not.
J 子どもたちは、トマトを食べたあとに何をしますか。 :: 手を洗って、歌を歌う。
J 子どもたちの顔が赤くなったのは、なぜだと考えられますか。 :: 赤いトマトの汁が顔についたから。 :: They eat many tomatoes, and their faces are red, too.
! kindergarten=幼稚園; rose=バラ

# 3 :: What Do You Need? :: 何がいりますか :: 会話 :: g1-u04
Mother: We {o:have some guests today}. :: 母：今日はお客さんが来るの。
Mother: They {f:are|be} your father's friends. :: 母：お父さんのお友達よ。

Rina: {o:do they like your cooking}? :: リナ：みんなお母さんの料理は好きなの。

Mother: Yes, they do, and they are six big men! :: 母：ええ、それに大きな男の人が6人よ。
Mother: We need a lot of {v:food}. :: 母：食べ物がたくさんいるわ。

Rina: Do we have any {f:eggs|egg}? :: リナ：卵はあるの。

Mother: Yes, we have ten, but we do not have any {v:milk}. :: 母：ええ、10個あるけれど、牛乳がないの。
Mother: I need two {v:boxes} of strawberries, too. :: 母：いちごも2箱いるわ。

Rina: Are {r:they|いちご} for a cake? :: リナ：それはケーキ用なの。

Mother: Yes, they are. :: 母：そうよ。
*Mother: Your father and his friends like sweet things. :: 母：お父さんとお友達は、あまいものが好きなの。

Rina: Those {v:men} are like children! :: リナ：その男の人たちは子どもみたいね。
*Rina: I want some cake, too. :: リナ：私もケーキがほしいわ。
○ 今日、6人の客が来る。 :: six big men とある。
× 家には卵がない。 :: we have ten とあり、10個ある。
× いちごはジャムのためのものである。 :: ケーキ用。
○ 父と友達は、あまいものが好きである。 :: like sweet things とある。
? What do they need for the cake? :: Strawberries. / Potatoes. / Bananas. / Rice balls.
? 家にないものは何ですか。 :: 牛乳 / 卵 / 水 / ジャガイモ
Q Do they have any eggs? :: Yes, they do.
Q Are the guests children? :: No, they are not.
J リナは、客の男の人たちについて何と言っていますか。 :: 子どもみたいだ。
J お母さんが "We need a lot of food." と言ったのは、なぜだと考えられますか。 :: 体の大きな男の人が何人も来て、たくさん食べそうだから。 :: they are six big men!
! guest=客; strawberry=いちご

# 4 :: My Treasure Box :: 私の宝箱 :: 作文 :: g1-u02
This is my treasure {v:box}. :: これは私の宝箱です。
I have many small {f:things|thing} in it. :: 中には小さなものがたくさん入っています。
{o:these are stones from a} river. :: これらは川の石です。
{r:They|川の石} are blue and green. :: 青や緑です。
*Those old coins are from my grandfather. :: あの古いコインは、祖父からもらったものです。
He and I {v:love} old things. :: 祖父と私は古いものが大好きです。

I have five {v:pictures}, too. :: 写真も5枚あります。
We {f:are|be} six years old in this picture. :: この写真の私たちは6歳です。
"We" are Kana and I. :: 「私たち」とは、カナと私です。
*We are good friends, but we do not live in the same town now. :: 私たちは仲よしですが、今は同じ町に住んでいません。
Our schools are different, but we {o:write letters to each_other}. :: 私たちの学校はちがいますが、手紙を書き合っています。
I have about thirty {v:letters} from Kana. :: カナからの手紙が約30通あります。
These {f:are|be} my real treasures. :: これらが私の本当の宝物です。
○ 箱の中には、川の石が入っている。 :: stones from a river とある。
× コインは父からもらったものである。 :: from my grandfather とあり、祖父から。
○ カナと筆者は、今は別の町に住んでいる。 :: we do not live in the same town now とある。
× カナからの手紙は5通ある。 :: 約30通。5は写真の数。
? What are the blue and green things? :: They are stones. / They are coins. / They are pictures. / They are letters.
? 筆者の本当の宝物は何ですか。 :: カナからの手紙 / 川の石 / 古いコイン / 6歳のときの服
Q Are Kana and the writer good friends? :: Yes, they are.
Q Do they live in the same town now? :: No, they do not.
J 筆者とカナは、今どのようにして連絡を取り合っていますか。 :: 手紙を書き合っている。
J 6歳のころ、筆者とカナはどのような所に住んでいたと考えられますか。 :: 同じ町。 :: we do not live in the same town now
! treasure=宝物; coin=コイン; different=ちがう; each other=おたがいに

@g1-u06
# 1 :: My Grandfather's Shop :: 祖父の店 :: 人物紹介 :: g1-u04
My grandfather {f:has|have} a small bike shop. :: 祖父は小さな自転車屋をやっています。
He gets up at five and {f:opens|open} his shop at seven. :: 彼は5時に起きて、7時に店を開けます。
*He does not use a computer, but he knows every bike in our town. :: 彼はコンピューターを使いませんが、町のすべての自転車を知っています。
Many students {v:come} to his shop before school. :: 多くの生徒が、学校の前に彼の店に来ます。

A girl {v:says}, "My bike makes a strange sound." :: 女の子が「私の自転車、変な音がするんです」と言います。
He {o:listens to the sound} and smiles. :: 彼はその音を聞いて、ほほえみます。
"{r:It|女の子の自転車} needs some {v:oil}." :: 「油がいるね。」
He works for five {v:minutes}. :: 彼は5分間、作業をします。
"Is it expensive?" the girl asks. :: 「高いですか」と女の子がたずねます。
"No, it is free. :: 「いや、ただだよ。
{o:have a nice day}!" :: いい一日を。」
*My grandfather does not have a lot of money, but he has a lot of friends. :: 祖父はお金はあまり持っていませんが、友達はたくさんいます。
Does your town have a {v:shop} like this? :: あなたの町に、このような店はありますか。
○ 祖父は7時に店を開ける。 :: opens his shop at seven とある。
× 祖父は仕事でコンピューターを使う。 :: He does not use a computer とある。
× 女の子はお金をはらった。 :: it is free とあり、無料だった。
○ 祖父には友達がたくさんいる。 :: he has a lot of friends とある。
? What does the grandfather do? :: He works at a bike shop. / He works at a school. / He makes computers. / He drives a bus.
? What does the girl's bike need? :: Some oil. / A new bell. / Some water. / A new light.
Q Does the grandfather get up at five? :: Yes, he does.
Q Does he use a computer? :: No, he does not.
J 女の子の自転車には、どのような問題がありましたか。 :: 変な音がすること。
J 祖父は、仕事をするうえで何を大切にしていると考えられますか。 :: （例）お金をもうけることよりも、人の役に立つこと。 :: No, it is free. / he has a lot of friends
! strange=変な; oil=油; expensive=高い; free=無料の

# 2 :: A Day of a Zoo Keeper :: 飼育員の1日 :: 仕事 :: g1-u05
Ms. Mori {f:works|work} at a zoo. :: 森さんは動物園で働いています。
She {f:takes|take} care of two elephants. :: 2頭のゾウの世話をしています。
Their names are Hana and Taro. :: 名前はハナとタロウです。
Every morning, she {v:cleans} their house and gives food to {o:the two big elephants}. :: 毎朝、彼女はゾウ舎をそうじして、2頭の大きなゾウにえさをあげます。
*Hana likes bananas, but Taro does not eat fruit. :: ハナはバナナが好きですが、タロウはくだものを食べません。
{r:He|タロウ} {v:eats} a lot of grass. :: 彼は草をたくさん食べます。

In the afternoon, many children come to the {v:zoo}. :: 午後は、多くの子どもたちが動物園に来ます。
"{o:does Taro sleep at night}?" a boy asks. :: 「タロウは夜に寝るの？」と男の子がたずねます。
"Yes, but he sleeps for only {v:three} hours." :: 「ええ、でも3時間しか寝ないのよ。」
*"I sleep for ten hours, and I am always sleepy!" the boy says. :: 「ぼくは10時間寝るけど、いつもねむいよ」と男の子は言います。
Ms. Mori {v:laughs}. :: 森さんは笑います。
She loves her {v:job}. :: 彼女は自分の仕事が大好きです。
○ 森さんは2頭のゾウの世話をしている。 :: two elephants とある。
× タロウはバナナが好きである。 :: タロウはくだものを食べない。
○ タロウは夜に3時間だけ寝る。 :: only three hours とある。
× 男の子は、少ししか寝ない。 :: 10時間寝る。
? What does Taro eat? :: He eats grass. / He eats bananas. / He eats fish. / He eats bread.
? What does Ms. Mori do every morning? :: She cleans the elephants' house. / She sleeps for ten hours. / She walks with the children. / She buys bananas.
Q Does Hana like bananas? :: Yes, she does.
Q Does Ms. Mori like her job? :: Yes, she does.
J 男の子の、寝ることについての悩みは何ですか。 :: 10時間寝ても、いつもねむいこと。
J 男の子の言葉を聞いて、森さんが笑ったのは、なぜだと考えられますか。 :: たくさん寝ているのに、いつもねむいと言ったのがおかしかったから。 :: I sleep for ten hours, and I am always sleepy!
! take care of=～の世話をする; grass=草; sleepy=ねむい

# 3 :: My Sister Does Not Talk in the Morning :: 朝は話さない姉 :: 家族 :: g1-u04
My sister Kaho is a high {v:school} student. :: 姉のカホは高校生です。
She {f:goes|go} to bed at one and gets up at seven thirty. :: 彼女は1時に寝て、7時30分に起きます。
In the morning, {o:my sister does not talk}. :: 朝、姉は話しません。
She {v:drinks} a cup of coffee, and then she runs to the station. :: コーヒーを1杯飲んで、それから駅まで走ります。
*She does not eat breakfast, and my mother worries. :: 彼女は朝食を食べないので、母は心配しています。

But in the {v:evening}, Kaho is a different person. :: しかし夕方になると、カホは別人です。
She {f:plays|play} the piano and sings. :: ピアノをひいて、歌います。
She helps my mother in the {v:kitchen}. :: 台所で母を手伝います。
*After dinner, she is my math teacher. :: 夕食のあとは、私の数学の先生です。
"What {o:does this number mean}?" I ask. :: 「この数字はどういう意味？」と私はたずねます。
{r:She|（姉の）カホ} answers with a smile. :: 彼女は笑顔で答えます。
I like my sister at night. :: 私は夜の姉が好きです。
○ カホは高校生である。 :: a high school student とある。
× カホは毎朝、朝食をしっかり食べる。 :: She does not eat breakfast とある。
× カホは歩いて駅まで行く。 :: she runs to the station とあり、走る。
○ カホは夕食のあと、筆者に数学を教える。 :: she is my math teacher とある。
? What does Kaho drink in the morning? :: Coffee. / Milk. / Tea. / Water.
? What does Kaho do in the evening? :: She plays the piano. / She runs to the station. / She plays tennis. / She goes to school.
Q Does Kaho eat breakfast? :: No, she does not.
Q Does Kaho help her mother? :: Yes, she does.
J 母が心配しているのは、なぜですか。 :: カホが朝食を食べないから。
J カホが朝、話をしないのは、なぜだと考えられますか。 :: 寝るのがおそくて、朝はまだねむいから。 :: She goes to bed at one
! worry=心配する; person=人
~ mean=意味する

# 4 :: The Robot in the Restaurant :: レストランのロボット :: 科学・くらし :: g1-u05
This restaurant {f:has|have} a new worker. :: このレストランには新しい働き手がいます。
Its name is Nyan, and {o:it looks like a cat}. :: 名前はニャンで、ねこのように見えます。
Nyan {f:carries|carry} food to the tables. :: ニャンは料理をテーブルに運びます。
It does not {v:walk}, but it moves on small wheels. :: 歩きませんが、小さな車輪で動きます。
*Children say, "Thank you," and it sings a song. :: 子どもたちが「ありがとう」と言うと、それは歌を歌います。

Mr. Oka cooks in this restaurant. :: 岡さんはこのレストランで料理を作っています。
"{o:does Nyan work every day}?" I ask. :: 「ニャンは毎日働くのですか」と私はたずねます。
"Yes, it does. :: 「はい、働きますよ。
It does not get tired, but it {v:needs} electricity." :: つかれませんが、電気が必要です。」
*"Nyan carries heavy dishes, and I have more {v:time} for my customers." :: 「ニャンが重い料理を運ぶので、私はお客さんのための時間がふえます。」
At nine, Mr. Oka {v:closes} the restaurant. :: 9時に、岡さんはレストランを閉めます。
"Good {v:night}, Nyan," he says to {r:it|（ロボットの）ニャン}. :: 「おやすみ、ニャン」と彼はそれに言います。
○ ニャンは料理を運ぶロボットである。 :: Nyan carries food to the tables. とある。
× ニャンは4本の足で歩く。 :: It does not walk とあり、車輪で動く。
○ ニャンには電気が必要である。 :: it needs electricity とある。
× レストランは8時に閉まる。 :: At nine とあり、9時。
? What does Nyan look like? :: It looks like a cat. / It looks like a dog. / It looks like a car. / It looks like a table.
? Who is Mr. Oka? :: He is a cook. / He is a teacher. / He is a customer. / He is a robot.
Q Does Nyan sing? :: Yes, it does.
Q Does Nyan walk? :: No, it does not.
J ニャンが重い料理を運ぶおかげで、岡さんはどうなりますか。 :: お客さんのための時間がふえる。
J 岡さんは、ニャンのことをどのように思っていると考えられますか。 :: いっしょに働く、大切な仲間。 :: Nyan carries heavy dishes, and I have more time for my customers. / Good night, Nyan
! wheel=車輪; electricity=電気; customer=客; heavy=重い

@g1-u07
# 1 :: The Quiet Baker :: 静かなパン職人 :: 仕事 :: g1-u06
Mr. Ueda is a {v:quiet} man. :: 上田さんは静かな人です。
He {f:makes|make} delicious bread in a small shop. :: 彼は小さな店でおいしいパンを作っています。
He {o:always gets up very early}. :: 彼はいつもとても早く起きます。
He works {v:slowly}, but his hands never stop. :: 彼はゆっくり働きますが、その手は決して止まりません。
*His bread is not cheap, but it is really good. :: 彼のパンは安くはありませんが、本当においしいです。

A little girl often {f:comes|come} to the shop. :: 小さな女の子がよく店に来ます。
{r:She|小さな女の子} speaks loudly. :: 彼女は大きな声で話します。
"Good {v:morning}! :: 「おはようございます。
I want {o:that big round bread}, please!" :: あの大きくて丸いパンをください。」
Mr. Ueda smiles and carefully puts it in a {v:bag}. :: 上田さんはほほえんで、それをていねいに袋に入れます。
*He does not say much, but his smile is warm. :: 彼はあまり話しませんが、その笑顔は温かいです。
The girl is happy, and her mother is happy, too. :: 女の子はうれしそうで、お母さんもうれしそうです。
× 上田さんは、とてもよく話す人である。 :: a quiet man とある。
○ 上田さんはいつもとても早く起きる。 :: always gets up very early とある。
× 上田さんのパンは安い。 :: not cheap とある。
× 女の子は小さな声で話す。 :: speaks loudly とあり、大きな声。
? How does Mr. Ueda work? :: He works slowly. / He works loudly. / He works quickly. / He works sadly.
? What does the girl want? :: Big round bread. / Small sweet bread. / A new bag. / A warm hat.
Q Does the girl speak loudly? :: Yes, she does.
Q Is Mr. Ueda's bread cheap? :: No, it is not.
J 上田さんは、パンをどのように袋に入れますか。 :: （ほほえんで、）ていねいに入れる。
J 女の子がこの店によく来るのは、なぜだと考えられますか。 :: パンがおいしく、上田さんの笑顔があたたかいから。 :: it is really good / his smile is warm
! cheap=安い; loudly=大きな声で

# 2 :: The Slow Runner :: 足のおそいランナー :: 学校生活 :: g1-u06
Kota is in the running club, but he {o:is not a fast runner}. :: コウタは陸上部ですが、走るのは速くありません。
He is always the {v:last} runner in the group. :: 彼はいつもグループのいちばん後ろを走ります。
*His friends run quickly, and he runs slowly behind the group. :: 友達は速く走り、彼はグループの後ろをゆっくり走ります。
But Kota {f:has|have} sharp eyes. :: でも、コウタは鋭い目をしています。
"Look, {o:that is a rare bird}!" :: 「見て、あれはめずらしい鳥だよ。」
"This flower {f:is|be} new here." :: 「この花はここでは新しいよ。」

His teacher, Ms. Abe, often runs with Kota. :: 先生の阿部先生は、よくコウタといっしょに走ります。
"You {v:know} the river well," she says. :: 「きみは川のことをよく知っているね」と先生は言います。
{r:She|阿部先生} {f:gives|give} a new job to Kota. :: 先生はコウタに新しい仕事をあげます。
Now he {v:writes} a short nature report every week. :: 今、彼は毎週、自然についての短いレポートを書いています。
*The other students read it happily, and they run slowly on Fridays! :: ほかの生徒たちはそれを楽しく読み、金曜日にはゆっくり走ります。
Kota is a {v:special} runner. :: コウタは特別なランナーです。
× コウタは走るのがとても速い。 :: not a fast runner とある。
○ コウタは鳥や花によく気がつく。 :: sharp eyes とあり、鳥や花を見つけている。
× コウタは毎日レポートを書く。 :: every week とあり、毎週。
○ ほかの生徒は、コウタのレポートを楽しく読む。 :: read it happily とある。
? Who is Ms. Abe? :: She is a teacher. / She is a student. / She is Kota's sister. / She is a writer.
? What does Kota write? :: A nature report. / A long letter. / A song. / A diary about his family.
Q Does Kota run slowly? :: Yes, he does.
Q Is Kota in the running club? :: Yes, he is.
J 生徒たちが金曜日にゆっくり走るのは、なぜだと考えられますか。 :: （コウタのレポートを読んで、）川の自然を見たいから。
! sharp=鋭い; rare=めずらしい; nature=自然; report=レポート

# 3 :: An Old Red Umbrella :: 古い赤いかさ :: 物 :: g1-u05
I have an old {v:red} umbrella. :: 私は古い赤いかさを持っています。
It is not very big, but it {f:is|be} strong. :: あまり大きくありませんが、丈夫です。
My friends have {o:new_and pretty umbrellas}. :: 友達は新しくてきれいなかさを持っています。
"Your umbrella is so old," they {v:sometimes} say. :: 「あなたのかさ、とても古いね」と彼女たちはときどき言います。

*But this umbrella is very important to my family. :: でも、このかさは私の家族にとってとても大切です。
It is from my great-grandmother. :: それは、ひいおばあさんのものです。
Her name is Fumi, and she is ninety-eight years {v:old}. :: 名前はフミで、98歳です。
She {f:remembers|remember} everything clearly. :: 彼女は何でもはっきり覚えています。
"It is a {v:present} from my husband," she says softly. :: 「夫からの贈り物なのよ」と彼女は静かに言います。

{o:I like rainy days_now}. :: 私は今、雨の日が好きです。
{r:It|古い赤いかさ} is heavy, but I hold it carefully. :: それは重いですが、私は大切に持ちます。
*On a gray street, my red umbrella is really beautiful. :: 灰色の道で、私の赤いかさは本当に美しいです。
○ 筆者のかさは古いが、丈夫である。 :: old、strong とある。
× 筆者の友達は、古いかさを持っている。 :: new and pretty umbrellas とある。
○ フミは98歳である。 :: ninety-eight years old とある。
× 筆者は雨の日が好きではない。 :: I like rainy days now. とある。
? Who is Fumi? :: She is the writer's great-grandmother. / She is the writer's friend. / She is the writer's sister. / She is the writer's teacher.
? 筆者のかさについて、正しいものはどれですか。 :: 重い / 軽い / とても大きい / 青い
Q Is the umbrella new? :: No, it is not.
Q Does Fumi remember everything clearly? :: Yes, she does.
J そのかさは、もともとだれからだれへの贈り物でしたか。 :: フミの夫からフミへの贈り物。
J 友達に "so old" と言われても、筆者がこのかさを使い続けているのは、なぜだと考えられますか。 :: 家族の思い出がつまった、大切なかさだから。 :: this umbrella is very important to my family
! great-grandmother=ひいおばあさん; clearly=はっきりと; softly=静かに

# 4 :: The Little Blue House :: 小さな青い家 :: 物語 :: g1-u06
I know a little blue house in my town. :: 私は、町の小さな青い家を知っています。
{o:it is a very old house}, but its garden is beautiful. :: それはとても古い家ですが、庭は美しいです。
A tall man {f:lives|live} in the house. :: 背の高い男の人がその家に住んでいます。
He wears a long black {v:coat} and never smiles. :: 彼は長くて黒いコートを着ていて、決して笑いません。

*Children walk quickly near the house, and they speak very quietly. :: 子どもたちは家の近くを足早に歩き、とても静かに話します。

My ball is in his garden now! :: 今、私のボールが彼の庭にあります。
I knock on the door {v:softly}. :: 私はそっとドアをノックします。
The man opens the {v:door} slowly. :: 男の人はゆっくりドアを開けます。
"Is {r:this|（筆者の）ボール} your ball?" he asks. :: 「これはきみのボールかい」と彼はたずねます。
His voice {f:is|be} surprisingly kind. :: 彼の声は、おどろくほどやさしいです。
*He has a white rose for my mother, too. :: 彼は母への白いバラも持っています。
"I {o:want a good neighbor}," he says. :: 「私はよいご近所さんがほしいんだ」と彼は言います。
Now I {v:often} visit the little blue house. :: 今、私はよくその小さな青い家を訪ねます。
○ 青い家の庭は美しい。 :: its garden is beautiful とある。
× 男の人は背が低い。 :: A tall man とあり、背が高い。
× 男の人の声はこわかった。 :: surprisingly kind とあり、やさしかった。
○ 筆者は今、よくその家を訪ねている。 :: Now I often visit とある。
? What color is the man's coat? :: It is black. / It is blue. / It is white. / It is red.
? 男の人は筆者に、ボールのほかに何をくれましたか。 :: 白いバラ / 青いコート / 赤いボール / おかし
Q Is the house old? :: Yes, it is.
Q Does the man live in the blue house? :: Yes, he does.
J 男の人は、何がほしいと言っていますか。 :: よいご近所さん（隣人）。
J 子どもたちがこの家の近くを急いで通るのは、なぜだと考えられますか。 :: 家に住む男の人を、こわいと思っているから。 :: He wears a long black coat and never smiles.
! knock=ノックする; neighbor=近所の人; surprisingly=おどろくほど
~ rose=rose:バラ

@g1-u08
# 1 :: Lunch on the Roof :: 屋上の昼食 :: 学校生活 :: g1-u07
Our school {f:has|have} a small garden on the roof. :: 私たちの学校には、屋上に小さな庭があります。
On sunny days, my friends and I eat lunch {v:under} the grape tree. :: 晴れた日には、友達と私はブドウの木の下で昼食を食べます。
Miu sits {o:between Sho_and my brother}. :: ミウはショウと私の兄の間にすわります。
*We talk about music, books, and our homework. :: 私たちは音楽や本や宿題について話します。
At twelve thirty, a small bird {f:comes|come} from the river. :: 12時30分に、小さな鳥が川からやって来ます。
{r:It|小さな鳥} sits on the wall and looks at our rice balls. :: それは壁の上にとまって、私たちのおにぎりを見ます。

*We love the bird, but we do not give any food to it. :: 私たちはその鳥が大好きですが、食べ物はあげません。
"Wild birds find food by themselves," our science teacher {v:says}. :: 「野生の鳥は自分で食べ物を見つけます」と理科の先生は言います。
So we just {v:watch} it. :: だから、私たちはただ見ています。
{o:it sings for five minutes} and flies over the school. :: それは5分間歌って、学校の上を飛んでいきます。
Then the {v:bell} rings, and we run to our classroom. :: それからベルが鳴り、私たちは教室へ走ります。
○ 屋上の庭にはブドウの木がある。 :: under the grape tree とある。
× 生徒たちは鳥におにぎりをあげる。 :: do not give any food とある。
× 鳥は山のほうから来る。 :: from the river とあり、川から。
○ 鳥は5分間歌う。 :: for five minutes とある。
? What time does the bird come? :: At twelve thirty. / At twelve. / At one. / At eleven thirty.
? ミウの両どなりにいるのはだれですか。 :: ショウと筆者の兄 / 筆者とショウ / 筆者と先生 / ショウと先生
Q Does the bird sing? :: Yes, it does.
Q Do the students eat lunch on the roof on sunny days? :: Yes, they do.
J 理科の先生は、野生の鳥について何と言っていますか。 :: 自分で食べ物を見つける。
J 鳥がみんなの昼食のほうを見ているのは、なぜだと考えられますか。 :: （例）自分も食べたいと思っているから。 :: looks at our rice balls
! roof=屋上; grape=ブドウ; wild=野生の; by themselves=自分たちで

# 2 :: The 7:15 Bus :: 7時15分のバス :: 日常 :: g1-u06
I {o:go to school by bus}. :: 私はバスで学校へ行きます。
My bus {f:leaves|leave} at seven fifteen. :: 私のバスは7時15分に出ます。
An old woman gets on the bus {v:with} her dog, Koro. :: お年寄りの女性が、犬のコロといっしょにバスに乗ってきます。
Koro is a guide dog, so he {f:sits|sit} quietly by her feet. :: コロは盲導犬なので、女性の足もとに静かにすわっています。
*The dog works for the woman, and the people on the bus know it well. :: その犬は女性のために働いていて、バスの人たちはそれをよく知っています。

At the hospital, the {v:woman} gets off the bus. :: 病院で、その女性はバスを降ります。
Koro {o:walks in front of the woman}. :: コロは女性の前を歩きます。
*{r:He|（盲導犬の）コロ} stops at every red light and waits for the green light. :: 彼は赤信号のたびに止まり、青信号を待ちます。
I look at the dog from the window. :: 私は窓からその犬を見ます。
The city is noisy {v:before} eight, but Koro is calm. :: 8時前の町はさわがしいですが、コロは落ち着いています。
I want a job {v:like} that. :: 私もあのような仕事がしたいです。
○ 筆者のバスは7時15分に出る。 :: at seven fifteen とある。
× コロは女性のペットで、バスの中でよくほえる。 :: 盲導犬で、静かにすわっている。
○ 女性は病院でバスを降りる。 :: At the hospital とある。
× コロは女性の後ろを歩く。 :: in front of her とあり、前。
? コロはバスの中で、どこにすわりますか。 :: 女性の足もと / 運転手のとなり / 座席の上 / 筆者の近く
? What does Koro do at a red light? :: He stops. / He runs. / He sleeps. / He looks at the bus.
Q Does the writer go to school by train? :: No, the writer does not.
Q Is Koro a guide dog? :: Yes, he is.
J 8時前の町とコロの様子を、それぞれ書きなさい。 :: 町はさわがしいが、コロは落ち着いている。
J 最後の文から、筆者は将来どのような仕事をしたいと考えられますか。 :: 困っている人を助ける仕事。 :: The dog works for the woman
! guide dog=盲導犬; noisy=さわがしい; calm=落ち着いた

# 3 :: Tea or Coffee? :: 紅茶、それともコーヒー :: 会話 :: g1-u04
Clerk: Hello. :: 店員：いらっしゃいませ。
Clerk: Do you want tea {v:or} coffee? :: 店員：紅茶とコーヒー、どちらになさいますか。

Nana: I want tea {o:with milk_and sugar}. :: ナナ：ミルクと砂糖を入れた紅茶をください。
Nana: My father {f:drinks|drink} black coffee. :: ナナ：父はブラックコーヒーです。

Clerk: OK. :: 店員：かしこまりました。
Clerk: The table {v:by} the window is free. :: 店員：窓のそばのテーブルがあいていますよ。

Nana: Thank you, but my father {f:likes|like} that seat near the piano. :: ナナ：ありがとうございます、でも父はピアノの近くのあの席が好きなんです。
*Nana: He {f:plays|play} the piano after coffee, and I sing by the piano. :: ナナ：父はコーヒーのあとにピアノをひいて、私はピアノのそばで歌うんです。

Clerk: Oh, {r:you|ナナと父親} {f:are|be} the Saturday singers! :: 店員：ああ、あなたたちは「土曜の歌い手」さんですね。
Clerk: {o:we have a cake for} you. :: 店員：お二人にケーキがありますよ。

Nana: A {v:cake}? :: ナナ：ケーキを？

*Clerk: Yes, it is from the old {v:man} at the table behind you. :: 店員：はい、後ろのテーブルの、お年寄りの男性からです。
Clerk: He {v:comes} here for your songs every Saturday. :: 店員：毎週土曜日に、あなたたちの歌を聞きにここへ来るんですよ。
× ナナはブラックコーヒーを注文した。 :: ミルクと砂糖を入れた紅茶。
× 父は窓のそばの席が好きである。 :: ピアノの近くの席が好き。
○ ナナは父のピアノに合わせて歌う。 :: I sing by the piano とある。
○ ケーキは、お年寄りの男性からの贈り物である。 :: from the old man とある。
? What does Nana's father drink? :: Black coffee. / Tea with milk. / Tea with sugar. / Cold water.
? ナナと父がこの店に来るのは何曜日ですか。 :: 土曜日 / 日曜日 / 金曜日 / 月曜日
Q Does Nana's father play the piano? :: Yes, he does.
Q Is the table by the window free? :: Yes, it is.
J お年寄りの男性は、何のために毎週この店に来ますか。 :: ナナと父の歌を聞くため。
J 店の人は、はじめ、ナナたちについて何に気づいていなかったと考えられますか。 :: いつもこの店で歌っている2人だということ。 :: Oh, you are the Saturday singers!
! seat=席; free=あいている

# 4 :: Two Clocks on the Wall :: 壁の2つの時計 :: 家族 :: g1-u06
We have two clocks {v:on} the kitchen wall. :: 私たちの台所の壁には、時計が2つかかっています。
The left clock {f:shows|show} the time in Japan. :: 左の時計は日本の時刻を示しています。
The right clock is for London. :: 右の時計はロンドン用です。
My sister {f:studies|study} music there. :: 姉がそこで音楽を勉強しているのです。
*In winter, London is nine hours behind Japan. :: 冬の間、ロンドンは日本より9時間おくれています。

At six in the {v:evening}, my mother looks at the right clock. :: 夕方6時に、母は右の時計を見ます。
"It is nine in the morning in London," she says. :: 「ロンドンは朝の9時ね」と母は言います。
"Your sister is {o:on the way to school} now." :: 「お姉ちゃんは今、学校へ行くとちゅうね。」
*After dinner, we sit around the table and call my sister. :: 夕食のあと、私たちはテーブルを囲んですわり、姉に電話します。
{r:She|（ロンドンにいる）姉} talks about her friends and the food in London. :: 彼女は友達やロンドンの食べ物について話します。
I tell a story {v:about} our cat. :: 私はうちのねこの話をします。
{o:we do not talk for a long} time, but it is a happy time. :: 長くは話しませんが、幸せな時間です。
Good night, Japan, {v:and} good afternoon, London! :: おやすみ、日本。こんにちは、ロンドン。
× 右の時計は日本の時刻を示している。 :: 日本は左の時計。
○ 姉はロンドンで音楽を勉強している。 :: studies music there とある。
× 冬、日本が夕方6時のとき、ロンドンは夜の9時である。 :: nine in the morning とあり、朝の9時。
× 家族は姉と毎回長い時間話す。 :: do not talk for a long time とある。
? What does the left clock show? :: The time in Japan. / The time in London. / The time in New York. / The time of dinner.
? 筆者は電話で何について話しますか。 :: うちのねこ / 学校の友達 / ロンドンの食べ物 / 音楽の授業
Q Does the family have two clocks in the kitchen? :: Yes, they do.
Q Does the sister live in Japan now? :: No, she does not.
J 家族は、いつ姉に電話をしますか。 :: 夕食のあと。
J お母さんが夕方に右の時計を見るのは、なぜだと考えられますか。 :: はなれて暮らす姉が、今何をしているかを知りたいから。 :: Your sister is on the way to school now.

@g1-u09
# 1 :: Whose Pen Is This? :: このペンはだれのもの :: 学校生活 :: g1-u06
This blue pen is on my desk, but {o:it is not mine}. :: この青いペンは私のつくえの上にありますが、私のものではありません。
I ask Ryo, "Is this pen {v:yours}?" :: 私はリョウに「このペンはあなたのもの？」とたずねます。
"No, it is not mine," he says. :: 「いや、ぼくのじゃないよ」と彼は言います。
"Maybe it is Mr. Tani's. :: 「谷先生のかもしれないね。
He always {f:has|have} many pens with him." :: 先生はいつもペンをたくさん持っているから。」
*I go to Mr. Tani and show it to him. :: 私は谷先生のところへ行って、それを見せます。

"Oh, I know this pen," he says. :: 「ああ、このペンは知っているよ」と先生は言います。
"It is Kumi's. :: 「クミさんのだ。
{o:her father gives a pen} to her every birthday." :: お父さんが誕生日のたびに、彼女にペンをあげるんだよ。」
Kumi {f:sits|sit} in the library after school. :: クミは放課後、図書館にいます。
I find {r:her|クミ} and give the pen to her. :: 私は彼女を見つけて、ペンをわたします。
"Thank you! :: 「ありがとう。
This is very {v:important} to me." :: これは私にとってとても大切なの。」
*"My father lives in another {v:city}, and I write letters to him with it." :: 「父は別の町に住んでいて、私はこれで父に手紙を書くの。」
Her smile is {v:bright}, and I am happy, too. :: 彼女の笑顔は明るく、私もうれしくなります。
× 青いペンはリョウのものだった。 :: リョウは not mine と答えた。
○ 谷先生は、ペンの持ち主を知っていた。 :: I know this pen / It is Kumi's. とある。
× クミは教室にいた。 :: in the library とある。
○ クミの父は、別の町に住んでいる。 :: lives in another city とある。
? 青いペンはだれのものですか。 :: クミ / リョウ / 谷先生 / 筆者
? クミは、そのペンで何をしますか。 :: 父に手紙を書く / 宿題をする / 絵をかく / 日記を書く
Q Is the pen Ryo's? :: No, it is not.
Q Does Mr. Tani have many pens? :: Yes, he does.
J クミの父は、いつクミにペンをあげますか。 :: 毎年の誕生日。
J ペンの持ち主が "This is very important to me." と言ったのは、なぜだと考えられますか。 :: はなれて暮らす父がくれたペンで、父への手紙にも使うから。 :: My father lives in another city, and I write letters to him with it.
! maybe=もしかしたら; another=別の

# 2 :: Our Math Teacher :: 私たちの数学の先生 :: 人物紹介 :: g1-u06
Ms. Lee teaches math to us. :: リー先生は私たちに数学を教えています。
We {v:like} her very much, but we do not like her tests! :: 私たちは先生が大好きですが、先生のテストは好きではありません。
{o:her tests are very hard} for me. :: 先生のテストは私にはとても難しいです。
After school, I often {v:visit} her in the math room. :: 放課後、私はよく数学室に先生を訪ねます。
She never {f:gives|give} the answer to me. :: 先生は決して私に答えを教えません。
*She only asks me, "Why do you think so?" :: 先生はただ「なぜそう思うの」と私にたずねます。

Ms. Lee {f:has|have} two sons. :: リー先生には息子が2人います。
Their pictures are on her desk. :: 2人の写真が先生のつくえの上にあります。
She {o:cooks dinner for them} every day. :: 先生は毎日、2人に夕食を作ります。
"Math is easy, but my sons are {v:difficult}," she says and laughs. :: 「数学は簡単だけど、息子たちは難しいわ」と言って先生は笑います。
*They do not listen to her, but they always eat her curry. :: 2人は先生の言うことを聞きませんが、カレーはいつも食べます。
Ms. Lee is a teacher and a {v:mother}. :: リー先生は、先生であり、お母さんでもあります。
Both are hard jobs, and I respect {r:her|リー先生}. :: どちらも大変な仕事で、私は先生を尊敬しています。
○ 筆者は放課後、よくリー先生を訪ねる。 :: I often visit her とある。
× リー先生は、すぐに答えを教えてくれる。 :: never gives the answer とある。
○ リー先生には息子が2人いる。 :: two sons とある。
× 息子たちは先生のカレーが好きではない。 :: always eat her curry とある。
? What does Ms. Lee teach? :: Math. / English. / Music. / Cooking.
? 先生のつくえの上には何がありますか。 :: 息子たちの写真 / カレー / テストの答え / 花
Q Does Ms. Lee have two sons? :: Yes, she does.
Q Are her tests easy for the writer? :: No, they are not.
J リー先生が「難しい」と言っているのは、だれのことですか。 :: 2人の息子。
J リー先生が筆者に "Why do you think so?" と聞くのは、なぜだと考えられますか。 :: 筆者に、自分の力で考えてほしいから。 :: She never gives the answer to me.
! both=両方; respect=尊敬する

# 3 :: My Brother's Room and Mine :: 兄の部屋とぼくの部屋 :: 家族 :: g1-u08
My brother and I have our own rooms. :: 兄とぼくには、それぞれ自分の部屋があります。
{o:his room is always clean}, but mine is not. :: 兄の部屋はいつもきれいですが、ぼくのはちがいます。
His books are {v:on} the shelf, and mine are on the floor. :: 兄の本はたなの上にありますが、ぼくのは床の上です。
*My mother often comes to my room and looks at me with sad eyes. :: 母はよくぼくの部屋に来て、悲しそうな目でぼくを見ます。
"Your brother cleans his room, but you do not clean {v:yours}," she says. :: 「お兄ちゃんは部屋をそうじするのに、あなたは自分のをしないのね」と母は言います。

But my brother {f:has|have} a secret. :: でも、兄には秘密があります。
He {f:puts|put} his old things in my room at night! :: 兄は夜、古い物をぼくの部屋に置くのです。
"This is not my {v:jacket}. :: 「これはぼくの上着じゃない。
{r:It|（弟の部屋にあった）上着} is his," I say to her. :: お兄ちゃんのだよ」とぼくは母に言います。
My mother talks to him. :: 母は兄に話します。
*He smiles at us and says, "Sorry, but your room is a good box for {v:me}." :: 兄はぼくたちにほほえんで、「ごめん、でもきみの部屋はぼくのいい箱なんだ」と言います。
Now {o:my mother looks at him} with angry {v:eyes}. :: 今、母は怒った目で兄を見ています。
○ 兄の部屋はいつもきれいである。 :: His room is always clean とある。
× 筆者の本はたなの上にある。 :: mine are on the floor とあり、床の上。
○ 兄は、夜に自分の古い物を筆者の部屋に置いている。 :: puts his old things in my room at night とある。
× 上着は筆者のものだった。 :: It is his とあり、兄のもの。
? 上着はだれのものですか。 :: 兄 / 筆者 / 母 / 父
? 最後に母は、だれに対して怒っていますか。 :: 兄 / 筆者 / 父 / 自分
Q Is the writer's room clean? :: No, it is not.
Q Does the brother have a secret? :: Yes, he does.
J 兄の秘密とは何ですか。 :: 夜、自分の古い物を弟（筆者）の部屋に置いていること。
J 母は、兄と話して、どのようなことに気づいたと考えられますか。 :: 筆者の部屋がちらかっているのは、兄のせいでもあること。 :: your room is a good box for me
! secret=秘密; floor=床

# 4 :: A Song for Them :: 彼らのための歌 :: 音楽 :: g1-u06
Every Saturday, our band {v:visits} an old people's home. :: 毎週土曜日、私たちのバンドは老人ホームを訪ねます。
We {o:play old songs for them}. :: 私たちは彼らのために昔の歌を演奏します。
The people know the songs well and sing with us. :: みんなは歌をよく知っていて、私たちといっしょに歌います。
*One woman always holds my hand and says, "This song is ours." :: 1人の女性はいつも私の手をにぎって、「この歌は私たちのものよ」と言います。
Her {v:husband} loves the song, too. :: 彼女の夫もその歌が大好きです。
He {f:sings|sing} it loudly beside {r:her|（筆者の手をにぎる）女性}. :: 彼はそれを、彼女のとなりで大きな声で歌います。

I do not know my grandparents. :: 私は祖父母を知りません。
These people are {v:like} grandparents to me. :: この人たちは、私にとって祖父母のようです。
They ask me about my school, and I {o:ask them about their} lives. :: 彼らは私に学校のことをたずね、私は彼らにその人生についてたずねます。
Mr. Endo {f:teaches|teach} old dances to us. :: 遠藤さんは、私たちに昔のおどりを教えてくれます。
*Our music is a present for them, but their stories {f:are|be} a present for us. :: 私たちの音楽は彼らへの贈り物ですが、彼らの話は私たちへの贈り物です。
Saturday is my favorite {v:day}. :: 土曜日は私の大好きな日です。
× バンドは毎日、老人ホームを訪ねる。 :: Every Saturday とあり、毎週土曜日。
○ 老人ホームの人たちは、いっしょに歌う。 :: sing with us とある。
× 筆者は祖父母といっしょに暮らしている。 :: I do not know my grandparents. とある。
○ 遠藤さんは昔のおどりを教えてくれる。 :: teaches old dances to us とある。
? What does the band play for the people? :: Old songs. / New songs. / English songs. / School songs.
? 筆者は老人ホームの人たちを、どのように感じていますか。 :: 祖父母のよう / 先生のよう / 友達のよう / 子どものよう
Q Does the woman's husband like the song? :: Yes, he does.
Q Is Saturday the writer's favorite day? :: Yes, it is.
J 筆者は、何が「私たちへの贈り物」だと言っていますか。 :: 老人ホームの人たちの話。
J 女性が "This song is ours." と言うのは、なぜだと考えられますか。 :: （例）夫との思い出がある歌だから。 :: Her husband loves the song, too.
! old people's home=老人ホーム; favorite=大好きな

@g1-u10
# 1 :: What Time Is It in Your City? :: そちらは何時ですか :: 会話 :: g1-u06
Sara: Hi, Daiki. :: サラ：こんにちは、ダイキ。
Sara: {o:what time is it} in Osaka? :: サラ：大阪は何時ですか。

Daiki: It {f:is|be} nine in the evening. :: ダイキ：夜の9時です。
Daiki: How is the {v:weather} in Sydney? :: ダイキ：シドニーの天気はどうですか。

Sara: It is hot and sunny. :: サラ：暑くて晴れています。
*Sara: Christmas is in summer here, and we go to the beach. :: サラ：ここではクリスマスは夏で、私たちは浜辺へ行きます。

Daiki: In summer? :: ダイキ：夏に？
Daiki: {v:Where} do you eat Christmas dinner? :: ダイキ：クリスマスのごちそうはどこで食べるのですか。

Sara: We {o:eat it in the garden}. :: サラ：庭で食べます。
Sara: My uncle {f:wears|wear} a red shirt and a white beard. :: サラ：おじが赤いシャツを着て、白いひげをつけます。
Sara: {r:He|（サラの）おじ} is our summer Santa! :: サラ：おじは私たちの夏のサンタなんです。

Daiki: How {v:old} is your uncle? :: ダイキ：おじさんは何歳ですか。

Sara: He is sixty. :: サラ：60歳です。
Sara: What do you do on Christmas Day? :: サラ：あなたはクリスマスに何をしますか。

*Daiki: I eat cake with my family, and we play cards. :: ダイキ：家族とケーキを食べて、トランプをします。
Daiki: Which do you like, a hot Christmas {v:or} a cold Christmas? :: ダイキ：暑いクリスマスと寒いクリスマス、どちらが好きですか。

Sara: Both! :: サラ：両方です。
× 大阪は今、朝の9時である。 :: nine in the evening とあり、夜の9時。
○ シドニーでは、クリスマスは夏にある。 :: Christmas is in summer here とある。
× サラの家族は、クリスマスのごちそうを家の中で食べる。 :: in the garden とある。
○ ダイキは家族とケーキを食べる。 :: I eat cake with my family とある。
? What does Sara's uncle wear on Christmas Day? :: A red shirt. / A white coat. / A black hat. / A blue shirt.
? How is the weather in Sydney? :: It is hot and sunny. / It is cold and snowy. / It is rainy. / It is cloudy.
Q How old is Sara's uncle? :: He is sixty (years old).
Q Where does Sara's family go on Christmas? :: They go to the beach.
J サラの国のクリスマスが日本とちがう点を、1つ書きなさい。 :: （例）季節が夏であること。／庭でごちそうを食べること。／浜辺へ行くこと。
J 2人が話しているとき、大阪の季節は何だと考えられますか。理由も書きなさい。 :: 冬。シドニーが今、暑い夏だから。 :: It is hot and sunny. Christmas is in summer here
! beard=あごひげ; beach=浜辺; both=両方

# 2 :: Who Is the Quiet Helper? :: 静かな助っ人はだれ :: 物語 :: g1-u06
Our classroom is always clean in the morning. :: 私たちの教室は、朝いつもきれいです。
{o:who cleans it} before school? :: 学校の前にだれがそうじをするのでしょう。
"I do not {v:know}," my teacher says. :: 「知らないなあ」と先生は言います。
"When do you come to school?" I ask my friends. :: 「いつ学校に来るの」と私は友達にたずねます。
*They come at eight, but the room is clean at seven thirty. :: 彼らは8時に来ますが、教室は7時30分にはきれいです。

So I go to school at {v:seven} today. :: そこで今日、私は7時に学校へ行きます。
A boy is in the room with a wet {v:cloth}. :: ぬれたふきんを持った男の子が教室にいます。
It {f:is|be} Yuto, the quiet boy from Class C. :: それはC組の静かな男の子、ユウトです。
"This is not your {v:classroom}. :: 「ここはきみの教室じゃないよ。
{o:why do you clean our} room?" I ask. :: どうしてぼくたちの教室をそうじするの」と私はたずねます。
"My brother {f:is|be} in your class. :: 「弟がきみのクラスにいるんだ。
*He is weak, and dust is bad for him," Yuto says. :: 弟は体が弱くて、ほこりは体に悪いんだよ」とユウトは言います。
"How do you do this in thirty minutes?" :: 「30分でどうやってやるの。」
"I work fast. :: 「速くやるんだ。
And now I have you!" :: それに、今日からはきみがいる。」
From that day, {r:we|筆者とユウト} {v:clean} the room together. :: その日から、私たちはいっしょに教室をそうじします。
○ 筆者の教室は7時30分にはきれいである。 :: the room is clean at seven thirty とある。
× 先生は、だれがそうじをしているか知っていた。 :: I do not know とある。
× ユウトは筆者と同じクラスである。 :: Class C とある。
○ ほこりは、ユウトの弟の体に悪い。 :: dust is bad for him とある。
? Who cleans the classroom? :: Yuto does. / The teacher does. / Yuto's brother does. / The writer's friends do.
? What time does the writer go to school today? :: At seven. / At seven thirty. / At eight. / At eight thirty.
Q Whose brother is in the writer's class? :: Yuto's brother is.
Q How is the classroom in the morning? :: It is clean.
J ユウトが教室をそうじしているのは、なぜですか。 :: 体の弱い弟がそのクラスにいて、ほこりが弟の体に悪いから。
J "And now I have you!" という言葉には、どのような気持ちがこめられていると考えられますか。 :: （例）いっしょにそうじをする仲間ができて、うれしいという気持ち。 :: From that day, we clean the room together.
! cloth=ふきん; dust=ほこり; weak=弱い

# 3 :: How Do Animals Sleep? :: 動物はどうやって眠る :: 科学 :: g1-u06
{o:how long do you sleep} at night? :: あなたは夜、何時間眠りますか。
Koalas {v:sleep} for about twenty hours a day! :: コアラは1日に約20時間も眠ります。
Why do they sleep so much? :: なぜそんなに眠るのでしょう。
*They eat only leaves, and leaves do not give much energy to them. :: 彼らは葉しか食べず、葉からはあまりエネルギーがとれないのです。

Where do horses sleep? :: 馬はどこで眠るでしょう。
They often sleep on their {v:feet}. :: 彼らはよく立ったまま眠ります。
{r:They|馬} run away quickly from danger. :: 彼らは危険からすばやく逃げます。

{o:which animal sleeps with} one eye open? :: 片目を開けて眠るのはどの動物でしょう。
The answer {f:is|be} the dolphin. :: 答えはイルカです。
A dolphin {f:sleeps|sleep} with half of its brain. :: イルカは脳の半分で眠ります。
*The other half works, and the dolphin swims and breathes. :: もう半分は働いていて、イルカは泳いだり呼吸したりします。

What do you {v:need} for good sleep? :: よい眠りのために、あなたには何が必要ですか。
You need a {v:dark} and quiet room. :: 暗くて静かな部屋が必要です。
You do not need your phone! :: スマートフォンは必要ありません。
× コアラは1日に約12時間眠る。 :: about twenty hours とあり、約20時間。
○ 馬は、立ったまま眠ることが多い。 :: often sleep on their feet とある。
○ イルカは脳の半分ずつで眠る。 :: with half of its brain とある。
× 筆者は、よく眠るにはスマートフォンが必要だと言っている。 :: do not need your phone とある。
? What do koalas eat? :: Leaves. / Fish. / Fruit. / Grass.
? Which animal sleeps with one eye open? :: The dolphin does. / The koala does. / The horse does. / The dog does.
Q How long do koalas sleep? :: They sleep for about twenty hours (a day).
Q How do horses sleep? :: They (often) sleep on their feet.
J コアラが長い時間眠るのは、なぜですか。 :: 葉しか食べず、葉からはあまりエネルギーがとれないから。
J もしイルカの脳がすべて同時に眠ってしまったら、どうなると考えられますか。 :: 泳いだり、息をしたりできなくなる。 :: The other half works, and the dolphin swims and breathes.
! leaves=leaf（葉）の複数形; energy=エネルギー; brain=脳; breathe=呼吸する; danger=危険
~ leaves=leaf:葉; feet=足

# 4 :: The Lost Phone :: 落とし物の電話 :: 会話 :: g1-u09
Officer: Good afternoon. :: 警官：こんにちは。
Officer: {o:how do you spell your} name? :: 警官：お名前のつづりは。

Paul: P-A-U-L. :: ポール：P・A・U・L です。
Paul: I do not have my phone. :: ポール：私の電話がないんです。

Officer: {v:What} color is it? :: 警官：何色ですか。

Paul: It {f:is|be} black. :: ポール：黒です。

Officer: We have five black {v:phones} today. :: 警官：今日は黒い電話が5台あります。
Officer: {o:which one is yours}? :: 警官：どれがあなたのものですか。

Paul: They all look the same. :: ポール：みんな同じに見えます。
*Paul: Mine has a picture of my dog on the screen. :: ポール：私のは、画面に犬の写真があります。

Officer: What is your dog's {v:name}? :: 警官：犬の名前は何ですか。

Paul: His name {f:is|be} Taco. :: ポール：タコです。

Officer: {r:He|（ポールの犬の）タコ} has a big nose and a red hat, right? :: 警官：鼻が大きくて、赤いぼうしをかぶっていますね。

*Paul: Yes, that is my phone, and that is my good boy! :: ポール：はい、それが私の電話で、それが私のいい子です。

Officer: Here you are. :: 警官：はい、どうぞ。
Officer: But why does your dog {v:wear} a hat? :: 警官：でも、なぜ犬がぼうしをかぶっているのですか。

Paul: It is his birthday picture. :: ポール：誕生日の写真なんです。
× ポールの電話は白い。 :: It is black. とある。
○ 警察には黒い電話が5台あった。 :: five black phones とある。
○ ポールの犬の名前はタコである。 :: His name is Taco. とある。
× 画面の写真には、ポール自身が写っている。 :: 犬の写真。
? What is on the phone's screen? :: A picture of a dog. / A picture of a cat. / A picture of Paul. / A picture of a red car.
? Where is Paul? :: At a police station. / At a pet shop. / At a school. / At a hat shop.
Q What color is Paul's phone? :: It is black.
Q Whose dog is Taco? :: He is Paul's (dog).
J 犬がぼうしをかぶっているのは、なぜですか。 :: 誕生日の写真だから。
J ポールが話していないのに、警官が犬の鼻の大きさを知っていたのは、なぜだと考えられますか。 :: とどいた電話の画面の写真を見ていたから。 :: He has a big nose
! officer=警官; spell=つづる; screen=画面

@g1-u11
# 1 :: Rules of the Forest :: 森のルール :: 自然 :: g1-u08
Welcome to Green Forest. :: グリーンの森へようこそ。
I {f:am|be} your guide, Hiro. :: 私はガイドのヒロです。
Please {o:listen to me_carefully}. :: 私の話をよく聞いてください。
*Don't pick the flowers, and don't leave any trash here. :: 花をつまないで、ここにごみを残さないでください。
Many small animals live in this {v:forest}. :: この森には、小さな動物がたくさん住んでいます。
Be quiet, and use your {v:ears}. :: 静かにして、耳を使ってください。

Stop! :: 止まって。
Look at that {v:tree}. :: あの木を見てください。
A woodpecker {f:makes|make} a hole in it with its bill. :: キツツキがくちばしで木に穴をあけます。
{r:It|キツツキ} finds insects in the {v:hole} and eats them. :: それは穴の中で虫を見つけて食べます。
Don't {o:go near the tree}. :: 木に近づかないでください。

Now, let's sit down and close our {v:eyes}. :: では、すわって目を閉じましょう。
*Listen to the wind, the water, and the birds. :: 風と水と鳥の音を聞いてください。
What do you hear? :: 何が聞こえますか。
Tell your friends about it, and come again! :: 友達にそのことを話して、また来てくださいね。
○ この森には小さな動物がたくさん住んでいる。 :: Many small animals live in this forest. とある。
× ガイドは、花をつんでもよいと言っている。 :: Don't pick the flowers とある。
× ガイドは、木に近づくように言っている。 :: Don't go near the tree. とある。
○ 参加者は目を閉じて音を聞く。 :: close our eyes、Listen to the wind とある。
? Who is Hiro? :: He is a guide. / He is a farmer. / He is a student. / He is a doctor.
? What does the woodpecker eat? :: Insects. / Flowers. / Fish. / Leaves.
Q What does the woodpecker make in the tree? :: It makes a hole.
Q Do many animals live in the forest? :: Yes, they do.
J ガイドが「しないでください」と言っていることを2つ書きなさい。 :: （例）花をつむこと。ごみを残すこと。／木に近づくこと。
J ガイドが "Be quiet" と言ったのは、なぜだと考えられますか。 :: 動物をおどろかせず、森の音を聞けるようにするため。 :: Many small animals live in this forest. / use your ears
! woodpecker=キツツキ; bill=くちばし; hole=穴; trash=ごみ; insect=虫
~ bill=くちばし; wind=風

# 2 :: Grandma's Pancakes :: おばあちゃんのパンケーキ :: 料理 :: g1-u05
Let's {v:make} Grandma's pancakes! :: おばあちゃんのパンケーキを作りましょう。
First, {o:wash your hands with soap}. :: まず、石けんで手を洗ってください。
You {v:need} two eggs, milk, flour, and one banana. :: 卵2個、牛乳、小麦粉、バナナ1本が必要です。
*Break the eggs into a big bowl, and mix them with the milk. :: 大きなボウルに卵を割り入れて、牛乳と混ぜます。
Then add the flour slowly. :: それから小麦粉をゆっくり加えます。
Don't {o:mix it for a long} time. :: 長い時間混ぜてはいけません。

Now {v:open} Grandma's secret box. :: さあ、おばあちゃんの秘密の箱を開けましょう。
It {f:is|be} a banana! :: それはバナナです。
Cut the banana, and put {r:it|（切った）バナナ} in the bowl. :: バナナを切って、それをボウルに入れます。
Grandma always {f:says|say}, "Be patient." :: おばあちゃんはいつも「がまん強くね」と言います。
*Cook the pancake for three minutes, and don't touch it. :: パンケーキを3分間焼いて、さわらないでください。
Turn it over, and {v:wait} for two more minutes. :: ひっくり返して、あと2分待ちます。
Eat it with your family, and smile! :: 家族といっしょに食べて、笑いましょう。
○ 材料には卵を2個使う。 :: two eggs とある。
× 粉を入れたあとは、長い時間混ぜる。 :: Don't mix it for a long time. とある。
× パンケーキを焼いている間、何度もさわる。 :: don't touch it とある。
○ おばあちゃんは、いつも「がまん強く」と言う。 :: Be patient. とある。
? What is Grandma's secret? :: A banana. / An egg. / Some milk. / Some soap.
? パンケーキは、ひっくり返すまで何分焼きますか。 :: 3分 / 2分 / 5分 / 10分
Q How many eggs do you need? :: I need two (eggs).
Q What does Grandma always say? :: She (always) says, "Be patient."
J 料理を始める前に、まず何をしますか。 :: 石けんで手を洗う。
! flour=小麦粉; bowl=ボウル; mix=混ぜる; patient=がまん強い; turn over=ひっくり返す
~ break=割る

# 3 :: Be Kind to Your Eyes :: 目にやさしく :: 健康 :: g1-u06
Do you {v:use} a phone every night? :: あなたは毎晩、電話を使いますか。
Your eyes work hard for you, so {o:be kind to them}. :: 目はあなたのためにいっしょうけんめい働いているので、やさしくしてください。
Here {f:are|be} three easy rules from Dr. Noda. :: 野田先生からの3つの簡単なルールです。

Rule one: Don't look at your phone in a dark {v:room}. :: ルール1：暗い部屋で電話を見てはいけません。
Rule two: {o:look at green trees} every day. :: ルール2：毎日、緑の木を見てください。
*Go to the window, and look at a tree for twenty seconds. :: 窓のところへ行って、20秒間、木を見てください。
Rule three: Sleep well, and rest your {v:eyes}. :: ルール3：よく眠って、目を休ませてください。

*Dr. Noda does not wear glasses, but he is seventy years old. :: 野田先生は70歳ですが、めがねをかけていません。
He {f:reads|read} many books, but he never reads them in bed. :: 先生はたくさん本を読みますが、決してベッドの中では読みません。
"Please don't {v:forget} the trees," he always says. :: 「木のことを忘れないでください」と先生はいつも言います。
"{r:They|木} are good doctors, too." :: 「彼らもよいお医者さんですから。」
× 野田先生は、暗い部屋で電話を使うようにすすめている。 :: Don't look at your phone in a dark room. とある。
○ 野田先生は70歳である。 :: seventy years old とある。
× 野田先生はめがねをかけている。 :: does not wear glasses とある。
× 野田先生は、ベッドの中で本を読む。 :: never reads them in bed とある。
? How many rules does Dr. Noda have? :: Three. / Two. / Seven. / Twenty.
? 窓から木を見るのは、何秒間ですか。 :: 20秒間 / 3秒間 / 70秒間 / 7秒間
Q How old is Dr. Noda? :: He is seventy (years old).
Q Does Dr. Noda read many books? :: Yes, he does.
J 野田先生が「よいお医者さん」と呼んでいるものは何ですか。 :: 木（緑の木）。
! rule=ルール; second=秒; forget=忘れる
~ rest=休ませる

# 4 :: A Note on the Table :: テーブルの上のメモ :: 手紙 :: g1-u09
Dear Haruki, :: ハルキへ
Good morning. :: おはよう。
I {f:am|be} at work now, so please read this note. :: 今、仕事に行っているので、このメモを読んでね。
{o:eat your breakfast_first}. :: まず朝ごはんを食べて。
Your rice balls are on the {v:table}. :: おにぎりはテーブルの上にあるわ。
*Wash the dishes after breakfast, and don't break my favorite cup. :: 朝食のあとにお皿を洗って、私のお気に入りのカップを割らないでね。
Give some water to the {v:flowers}. :: 花に水をあげて。
But don't {o:give any milk to the} cat. :: でも、ねこに牛乳をあげてはだめよ。
Milk {f:is|be} bad for {r:her|ねこ}, and she always asks for more. :: 牛乳はあの子の体に悪いのに、いつももっとほしがるの。

Your grandfather {f:comes|come} at three. :: おじいちゃんが3時に来るわ。
Open the {v:door} for him, and be nice. :: ドアを開けてあげて、やさしくしてね。
*Don't talk about his hair, and please laugh at his jokes. :: 髪の話はしないで、じょうだんには笑ってあげてね。
He {f:is|be} so happy with {v:you}. :: おじいちゃんはあなたといると、とてもうれしいの。
Have a good day! :: いい一日を。
Mom :: ママより
× 母は今、ハルキといっしょに家にいる。 :: I am at work now とあり、仕事中。
○ ハルキの朝食はおにぎりである。 :: Your rice balls are on the table. とある。
× ねこに牛乳をあげるように頼まれている。 :: don't give any milk to the cat とある。
○ 祖父は3時に来る。 :: comes at three とある。
? What is bad for the cat? :: Milk. / Water. / Rice. / Flowers.
? 祖父について、母がハルキに頼んでいることはどれですか。 :: じょうだんに笑うこと / 髪をほめること / 昼食を作ること / 駅まで行くこと
Q Where are the rice balls? :: They are on the table.
Q What time does the grandfather come? :: He comes at three.
J 母は、皿を洗うときに何に気をつけるように言っていますか。 :: お気に入りのカップを割らないこと。
J お母さんが "Don't talk about his hair" と書いたのは、なぜだと考えられますか。 :: （例）祖父が、髪のことを気にしているから。 :: be nice
! note=メモ; favorite=お気に入りの; joke=じょうだん

@g1-u12
# 2 :: A Dog's Nose :: 犬の鼻 :: 科学 :: g1-u06
You can smell a cake in the kitchen. :: あなたは台所のケーキのにおいがわかります。
But {o:a dog can smell each} egg in the cake! :: でも、犬はケーキの中の卵1つ1つのにおいまでわかるのです。
A dog's nose {f:is|be} wonderful. :: 犬の鼻はすばらしいです。

Lucky {f:works|work} at a big airport. :: ラッキーは大きな空港で働いています。
{r:He|（犬の）ラッキー} can find fruit and meat in people's {v:bags}. :: 彼は人々のかばんの中のくだものや肉を見つけられます。
*He cannot read or write, but he can stop dangerous things. :: 彼は読み書きはできませんが、危険なものを止めることができます。
His partner, Ms. Ito, says, "I can't {v:work} without him." :: 相棒の伊藤さんは「彼がいなければ仕事ができません」と言います。

Some dogs can help sick people, {v:too}. :: 病気の人を助けられる犬もいます。
*They can smell a change in a person's body, and they can tell the doctor. :: 彼らは人の体の変化をにおいで感じ、医者に知らせることができます。
How {o:can they learn this job}? :: 彼らはどうやってこの仕事を覚えられるのでしょう。
They play a game with their {v:trainers} every day. :: 毎日、訓練士とゲームをするのです。
For dogs, a hard job is a fun {v:game}. :: 犬にとって、大変な仕事は楽しいゲームなのです。
○ ラッキーは空港で働いている。 :: Lucky works at a big airport. とある。
× ラッキーは字を読むことができる。 :: cannot read or write とある。
○ 病気の人の役に立つ犬もいる。 :: can help sick people とある。
× 犬は本を使って仕事を覚える。 :: 訓練士とのゲームで覚える。
? What can Lucky find in people's bags? :: Fruit and meat. / Books and pens. / Water and tea. / Money and phones.
? Who is Ms. Ito? :: She is Lucky's partner. / She is a doctor. / She is a sick person. / She is a cook.
Q Can Lucky read? :: No, he cannot.
Q Where does Lucky work? :: He works at a (big) airport.
J 病気の人を助ける犬は、何をにおいで感じることができますか。 :: 人の体の変化。
J 伊藤さんが "I can't work without him." と言ったのは、なぜだと考えられますか。 :: 人にはわからないにおいを、ラッキーがかぎ分けてくれるから。 :: a dog can smell each egg in the cake!
! partner=相棒; trainer=訓練士; dangerous=危険な; without=〜なしで
~ lucky=-; smell=においがわかる; change=変化

# 3 :: I Can't Swim :: 泳げない :: 作文 :: g1-u09
I {o:can run_and jump well}, but I can't swim. :: 私は走ったりとんだりするのは得意ですが、泳げません。
My little sister Rio can swim like a fish. :: 妹のリオは魚のように泳げます。
*"Why can't you swim? It is so easy!" she says to me. :: 「なぜ泳げないの。すごく簡単なのに」と彼女は私に言います。
I {f:am|be} not happy, so I go to the pool with my grandfather. :: 私はおもしろくないので、祖父とプールへ行きます。

"Can you {v:teach} swimming, Grandpa?" :: 「おじいちゃん、水泳を教えられる？」
"No, I can't swim, but {o:I can help you}." :: 「いや、わしは泳げないが、手伝うことはできるよ。」
He {f:holds|hold} my hands in the water. :: 祖父は水の中で私の手をにぎります。
"Don't be afraid of the {v:water}. :: 「水をこわがらなくていい。
*You can't see the floor, but {r:it|（プールの）底} is always there." :: 底は見えなくても、いつもそこにあるからね。」
I {v:close} my eyes and kick. :: 私は目を閉じて足をけります。
One meter, two meters, three meters! :: 1メートル、2メートル、3メートル。
Now I can swim for five {v:meters}. :: 今、私は5メートル泳げます。
"Your turn, Grandpa!" I say. :: 「次はおじいちゃんの番だよ」と私は言います。
× 筆者は、走るのが苦手である。 :: can run and jump well とある。
○ 筆者の妹は泳ぐのがじょうずである。 :: can swim like a fish とある。
× 祖父は水泳の選手である。 :: I can't swim とある。
○ 筆者は今、5メートル泳げる。 :: can swim for five meters とある。
? Who holds the writer's hands? :: The grandfather does. / The sister does. / The teacher does. / The mother does.
? 祖父は、水をこわがる筆者に何と言いましたか。 :: 底はいつもそこにある / 水は冷たくない / 妹が助けてくれる / 泳げなくてもよい
Q Can Rio swim well? :: Yes, she can.
Q Can the grandfather swim? :: No, he cannot.
J 最後の「次はおじいちゃんの番だよ」は、祖父に何をしてほしいという意味ですか。 :: 泳ぐ（泳ぎに挑戦する）こと。
! pool=プール; afraid=こわがって; floor=底; turn=順番
~ kick=（足を）ける

# 4 :: Drums for Everyone :: みんなの太鼓 :: 音楽 :: g1-u10
Can you {v:play} the drums? :: あなたは太鼓をたたけますか。
In our town, everyone can. :: 私たちの町では、みんなたたけます。
Every {v:summer}, we play big drums at the festival. :: 毎年夏に、私たちはお祭りで大きな太鼓をたたきます。
Small children can't use the big drums, so {o:they use small ones}. :: 小さい子どもは大きな太鼓を使えないので、小さいのを使います。
My grandmother {f:is|be} eighty, but she can play for ten minutes. :: 祖母は80歳ですが、10分間たたけます。

My friend Naoki can't {v:hear}. :: 友達のナオキは耳が聞こえません。
*He can't hear the sound, but he can feel it in his body. :: 彼は音を聞くことはできませんが、体でそれを感じられます。
He {f:puts|put} his hand on the drum and smiles. :: 彼は太鼓に手を置いて、ほほえみます。
Then {o:he plays with us_perfectly}. :: それから、彼は私たちと完ぺきに演奏します。
"How can you do {r:that|耳が聞こえないのに、みんなと完ぺきに太鼓を演奏すること}?" people ask with their hands. :: 「どうしてそんなことができるの」と、人々は手でたずねます。
*He answers with his hands, "The drum can speak to everyone." :: 彼は手で「太鼓はだれにでも話しかけられるんだ」と答えます。
Come to our {v:festival}, and feel our drums! :: 私たちのお祭りに来て、太鼓を感じてください。
○ この町では、夏のお祭りで太鼓をたたく。 :: Every summer ... at the festival とある。
× 小さい子どもも大きな太鼓を使う。 :: can't use the big drums とある。
× 筆者の祖母は1時間たたける。 :: for ten minutes とある。
○ ナオキは、体で太鼓の音を感じる。 :: feel it in his body とある。
? How old is the writer's grandmother? :: She is eighty. / She is eighteen. / She is sixty. / She is ten.
? How does Naoki talk with people? :: With his hands. / With a phone. / With a pen. / With his drum.
Q Can Naoki hear the sound? :: No, he cannot.
Q What does Naoki put on the drum? :: He puts his hand on it.
J ナオキは、太鼓について何と言っていますか。 :: だれにでも話しかけることができる。
J 筆者は最後の文で、どのような人に来てほしいと思っていると考えられますか。 :: （例）年れいや、音が聞こえるかどうかに関係なく、すべての人。 :: The drum can speak to everyone.
! perfectly=完ぺきに; festival=祭り; body=体

@g1-u13
# 1 :: Live from the River :: 川からの生中継 :: 放送 :: g1-u10
Hello, everyone! :: みなさん、こんにちは。
I am Rei, and I {f:am reporting|report} from the Aoi River. :: レイです、あおい川からお伝えしています。
The sun is {v:shining}, and many people are here today. :: 太陽がかがやいていて、今日はたくさんの人が来ています。
{o:what are they doing}? :: 彼らは何をしているのでしょう。
They are not swimming. :: 泳いでいるのではありません。
*They are picking up trash with gloves and big bags. :: 手袋と大きな袋を使って、ごみを拾っています。

This boy {f:is pulling|pull} something from the water. :: この男の子は水から何かを引っぱっています。
"What {o:are you pulling}?" :: 「何を引っぱっているの。」
"I don't know, but {r:it|男の子が水から引っぱっているもの（自転車）} is very heavy!" :: 「わからないけど、すごく重い。」
Now five people {f:are helping|help} him. :: 今、5人が彼を手伝っています。
One, two, three! :: 1、2、3。
Oh, it is an old {v:bike}! :: ああ、古い自転車です。
*Everyone is clapping and laughing. :: みんな拍手をして笑っています。
Look, small fish are coming back to the clean {v:river}. :: 見てください、きれいな川に小さな魚がもどってきています。
Please come and {v:join} us! :: みなさんも来て、参加してください。
× 人々は川で泳いでいる。 :: They are not swimming. とある。
○ 人々は川でごみを拾っている。 :: They are picking up trash とある。
× 男の子は一人で自転車を引き上げた。 :: 5人が手伝っている。
○ 川に小さな魚がもどってきている。 :: small fish are coming back とある。
? What is Rei doing? :: She is reporting from the river. / She is swimming in the river. / She is riding a bike. / She is taking pictures.
? What is in the water? :: An old bike. / A big fish. / A small boat. / A red bag.
Q Are many people picking up trash? :: Yes, they are.
Q How many people are helping the boy? :: Five people are.
J 人々は、ごみ拾いに何を使っていますか。 :: 手袋と大きな袋。
J 少し前まで、この川はどのような様子だったと考えられますか。 :: ごみでよごれていて、魚があまりいなかった。 :: small fish are coming back to the clean river
! report=中継する、伝える; trash=ごみ; clap=拍手する; pull=引っぱる; join=参加する

# 2 :: On the Phone with Dad :: 父との電話 :: 会話 :: g1-u10
Dad: Hi, Kai. :: 父：やあ、カイ。
Dad: What {f:are you doing|you do} now? :: 父：今、何をしているんだい。

Kai: I am {o:studying in my room}. :: カイ：部屋で勉強しているよ。

Dad: Really? :: 父：本当かい。
Dad: I can hear some {v:music}. :: 父：音楽が聞こえるよ。

Kai: Oh, Mika is listening to it in the living {v:room}. :: カイ：ああ、ミカが居間で聞いているんだ。

Dad: Is Mom {v:cooking} dinner? :: 父：ママは夕食を作っているのかい。

*Kai: No, she is sleeping on the sofa with the cat. :: カイ：ううん、ソファでねこと寝ているよ。

Dad: Who {f:is making|make} dinner, then? :: 父：じゃあ、だれが夕食を作っているんだい。

Kai: Nobody! :: カイ：だれも。
Kai: Can you {v:buy} some pizza? :: カイ：ピザを買ってきてくれる？

Dad: OK, I am {o:walking to the pizza shop}. :: 父：いいよ、ピザ屋に歩いて向かっているよ。

*Kai: Dad, I can see you from my window, and you are standing at our door! :: カイ：パパ、ぼくの窓からパパが見えるよ、うちの玄関に立っているじゃないか。

Dad: Yes, and I have {r:it|ピザ} in my {v:hands}. :: 父：そうだよ、それを両手に持ってね。
Dad: But you are not studying, Kai! :: 父：でも、勉強していないね、カイ。
× ミカは台所で料理をしている。 :: ミカは居間で音楽を聞いている。
○ 母はソファで寝ている。 :: she is sleeping on the sofa とある。
× カイは父にカレーを頼んだ。 :: pizza とあり、ピザ。
○ 電話の最後に、父は家の玄関にいる。 :: you are standing at our door とある。
? Who is listening to music? :: Mika is. / Kai is. / Mom is. / Dad is.
? Where is Mom sleeping? :: On the sofa. / In her bed. / In Kai's room. / In the car.
Q Is Mom cooking dinner? :: No, she is not.
Q What does Dad have in his hands? :: He has (some) pizza.
J 父が、カイが勉強していないとわかったのはなぜだと考えられますか。 :: カイが窓から外（父）を見ていたから。
! sofa=ソファ; nobody=だれも〜ない

# 3 :: Snow Monkeys :: 雪のサル :: 自然 :: g1-u08
It {f:is snowing|snow} in the mountains of Nagano. :: 長野の山に雪が降っています。
About fifty monkeys are {o:sitting in a hot spring}. :: 約50ぴきのサルが温泉に入っています。
Their faces are red, and their eyes are very {v:small}. :: 顔は赤く、目はとても小さいです。
*A mother monkey is holding her baby in the warm water. :: 母ザルが、温かいお湯の中で赤ちゃんをだいています。
Two young monkeys are {v:playing} with a snowball. :: 若いサル2ひきが雪玉で遊んでいます。

A photographer {f:is standing|stand} near them. :: 写真家が彼らの近くに立っています。
Her name is Julia, and she is from {v:France}. :: 名前はジュリアで、フランスの出身です。
"{o:why are you smiling}?" I ask her. :: 「なぜほほえんでいるのですか」と私は彼女にたずねます。
*"Look, the old monkey is sleeping like my grandfather!" she says. :: 「見て、あのお年寄りのサル、私の祖父みたいに眠っているの」と彼女は言います。
Her hands are cold, but {r:she|（写真家の）ジュリア} is taking many {v:pictures}. :: 手は冷たいですが、彼女はたくさん写真をとっています。
The monkeys do not look at us. :: サルたちは私たちを見ません。
They are enjoying their quiet {v:bath}. :: 静かなおふろを楽しんでいるのです。
○ 長野の山に雪が降っている。 :: It is snowing とある。
× サルは約15ひきいる。 :: About fifty とあり、約50ぴき。
× ジュリアは長野の出身である。 :: from France とある。
× サルたちは、ジュリアをずっと見ている。 :: do not look at us とある。
? What is the mother monkey doing? :: She is holding her baby. / She is playing with snow. / She is eating fruit. / She is looking at Julia.
? What is Julia doing? :: She is taking pictures. / She is taking a bath. / She is making a snowball. / She is climbing a mountain.
Q Where is Julia from? :: She is from France.
Q Is it snowing? :: Yes, it is.
J ジュリアがほほえんでいるのは、なぜですか。 :: お年寄りのサルが、自分の祖父のように眠っているから。
J 手が冷たいのに、ジュリアがサルたちのそばに立ち続けているのは、なぜだと考えられますか。 :: サルの様子がおもしろくて、夢中になっているから。 :: she is taking many pictures
! hot spring=温泉; photographer=写真家; snowball=雪玉

# 4 :: The School at Five O'Clock :: 5時の学校 :: 学校生活 :: g1-u08
It is five o'clock, and {o:our classes are over}. :: 5時になり、授業は終わりました。
But the school is not {v:quiet}. :: でも、学校は静かではありません。
On the first floor, the brass band {f:is practicing|practice} a new song. :: 1階では、吹奏楽部が新しい曲を練習しています。
In the art room, Saki is {v:painting} a picture of the sea. :: 美術室では、サキが海の絵をかいています。
*She is using only blue, but I can see many colors in it. :: 彼女は青だけを使っていますが、私にはその中にたくさんの色が見えます。
The basketball players {f:are running|run} in the gym. :: 体育館では、バスケットボール部員が走っています。
Their shoes are making a funny {v:sound}. :: くつが、おもしろい音をたてています。

What am I doing? :: 私は何をしているでしょう。
{o:I am writing about my} friends for the school newspaper. :: 学校新聞のために、友達のことを書いているのです。
*I am not playing or singing, but I am a part of this music. :: 演奏も歌もしていませんが、私もこの音楽の一部です。
Mr. Kudo {v:opens} the door and says, "Go home, Miki. :: 工藤先生がドアを開けて、「ミキ、帰りなさい。
Your mother is {v:waiting}." :: お母さんが待っているよ」と言います。
"One more minute, please!" I say to {r:him|工藤先生}. :: 「あと1分だけお願いします」と私は先生に言います。
× 5時の学校は静かである。 :: the school is not quiet とある。
○ サキは青だけを使って絵をかいている。 :: using only blue とある。
× ミキは体育館で走っている。 :: 学校新聞の記事を書いている。
○ ミキの母は待っている。 :: Your mother is waiting. とある。
? What is the brass band doing? :: It is practicing a new song. / It is running in the gym. / It is painting pictures. / It is writing a newspaper.
? What is Miki doing? :: She is writing. / She is singing. / She is running. / She is painting.
Q Where is Saki? :: She is in the art room.
Q Are the basketball players running? :: Yes, they are.
J ミキは、何のために友達のことを書いていますか。 :: 学校新聞のため。
J ミキが "One more minute, please!" と言ったのは、なぜだと考えられますか。 :: 学校新聞の記事を、もう少し書きたかったから。 :: I am writing about my friends for the school newspaper.
! brass band=吹奏楽部; gym=体育館; newspaper=新聞; be over=終わる
~ painting=paint:（絵の具で）かく; over=終わって

@g1-u14
# 1 :: The Wrong Bus :: ちがうバス :: 体験 :: g1-u09
Last Sunday, I {v:got} up late. :: この前の日曜日、私はおそく起きました。
I {f:had|have} a piano lesson at ten, so I ran to the bus stop. :: 10時にピアノのレッスンがあったので、バス停まで走りました。
I {o:did not look at the} number of the bus. :: 私はバスの番号を見ませんでした。
After twenty minutes, I {f:saw|see} the sea from the window. :: 20分後、窓から海が見えました。
*My piano teacher does not live near the sea! :: 私のピアノの先生は、海の近くには住んでいません。

I got off the bus and called my {v:teacher}. :: 私はバスを降りて、先生に電話しました。
"I took the wrong bus, and I am at the beach now," I said. :: 「ちがうバスに乗って、今、浜辺にいます」と私は言いました。
*She did not get angry, and she laughed. :: 先生は怒らず、笑いました。
"{o:what do you hear there}?" she asked. :: 「そこでは何が聞こえますか」と先生はたずねました。
"I hear the waves," I {v:answered}. :: 「波の音が聞こえます」と私は答えました。
"Good. :: 「いいですね。
Listen to {r:them|波（の音）} for ten minutes. :: それを10分間聞きなさい。
That is your {v:lesson} today." :: それが今日のレッスンです。」
The next Sunday, I played a song about the sea for her. :: 次の日曜日、私は先生に海の曲をひきました。
× 筆者はこの前の日曜日、早く起きた。 :: got up late とある。
○ 筆者はバスの番号を見なかった。 :: I did not look at the number とある。
× ピアノの先生は、筆者に怒った。 :: did not get angry とある。
○ 筆者は次の日曜日に、海の曲をひいた。 :: played a song about the sea とある。
? What time did the piano lesson start? :: At ten. / At nine. / At eleven. / At twenty past ten.
? What did the writer hear at the beach? :: The waves. / A piano. / A bus. / The birds.
Q Did the writer take the wrong bus? :: Yes, the writer did.
Q What did the writer see from the bus window? :: The writer saw the sea.
J 先生が言った「今日のレッスン」とは、何をすることですか。 :: 波の音を10分間聞くこと。
J バスの窓の外を見たとき、筆者は何に気づいたと考えられますか。 :: 乗るバスをまちがえたこと。 :: My piano teacher does not live near the sea!
! wrong=まちがった; wave=波; get off=降りる
~ call=電話する

# 2 :: A Letter in a Bottle :: びんの中の手紙 :: 物語 :: g1-u10
Two years ago, Hana {f:wrote|write} a short letter. :: 2年前、ハナは短い手紙を書きました。
She {o:put it in a bottle} and threw it into the sea. :: 彼女はそれをびんに入れて、海に投げました。
*She waited for a year, but nobody answered her. :: 彼女は1年待ちましたが、だれも返事をくれませんでした。
"Did a fish {v:eat} my letter?" she thought. :: 「魚が私の手紙を食べたのかな」と彼女は思いました。

Last month, a small box came to her {v:house}. :: 先月、小さな箱が彼女の家に届きました。
It {f:came|come} from an island in Hawaii. :: それはハワイの島から来ました。
{r:It|（ハナの家に届いた）小さな箱} had a letter and a white shell in it. :: 中には手紙と白い貝がらが入っていました。
"Hello, Hana. :: 「こんにちは、ハナ。
My {v:name} is Kai, and I am ten. :: ぼくの名前はカイ、10歳です。
I found your bottle on the {v:beach} near my house. :: 家の近くの浜辺で、あなたのびんを見つけました。
*I did not understand Japanese, so my grandmother read it to me. :: ぼくは日本語がわからなかったので、祖母が読んでくれました。
{o:she came from Japan} sixty years ago. :: 祖母は60年前に日本から来ました。
She {v:cried} and smiled." :: 祖母は泣いて、そしてほほえみました。」
Hana held the shell to her ear. :: ハナは貝がらを耳にあてました。
○ ハナは手紙をびんに入れて海に投げた。 :: threw it into the sea とある。
× ハナは1か月後に返事をもらった。 :: 1年待っても返事がなく、先月届いた。
× カイは日本語が読めた。 :: I did not understand Japanese とある。
○ カイの祖母は日本から来た。 :: She came from Japan とある。
? Where did Kai find the bottle? :: On the beach. / In the river. / At school. / In a box.
? What did Kai send to Hana with his letter? :: A white shell. / A bottle. / A picture. / A fish.
Q When did Hana write the letter? :: She wrote it two years ago.
Q How old is Kai? :: He is ten (years old).
J カイの祖母が手紙を読んだのは、なぜですか。 :: カイは日本語がわからなかったから。
J カイの祖母が泣いて、ほほえんだのは、なぜだと考えられますか。 :: 日本語の手紙を読んで、ふるさとの日本をなつかしく思ったから。 :: She came from Japan sixty years ago.
! shell=貝がら; island=島; threw=throw（投げる）の過去形; nobody=だれも〜ない

# 3 :: My First Curry :: はじめてのカレー :: 日常 :: g1-u11
My mother {f:caught|catch} a cold yesterday, so I made dinner. :: 昨日、母がかぜをひいたので、私が夕食を作りました。
"I can make {v:curry}," I said to my father. :: 「カレーなら作れるよ」と私は父に言いました。
First, I {v:washed} the potatoes and carrots. :: まず、ジャガイモとニンジンを洗いました。
Then I {o:cut them with a big} knife. :: それから、大きな包丁でそれらを切りました。
*I cried a lot with the onions, but I did not stop. :: 玉ねぎでたくさん涙が出ましたが、私はやめませんでした。
I cooked the meat and {v:vegetables} for thirty minutes. :: 肉と野菜を30分間煮ました。

My father {f:ate|eat} the curry first. :: 父が最初にカレーを食べました。
"{o:did you use sugar}?" he asked. :: 「砂糖を使ったの」と父はたずねました。
"No, I used salt," I said. :: 「ううん、塩を使ったよ」と私は言いました。
But the word on the box said "Sugar"! :: でも、箱の文字は「砂糖」でした。
My father did not say anything, and he drank a lot of {v:water}. :: 父は何も言わず、水をたくさん飲みました。
*Then my mother came to the kitchen and tried the curry. :: そのとき母が台所に来て、カレーを食べてみました。
"I like {r:it|（筆者が作った）カレー}. :: 「私は好きよ。
Children love sweet curry, and today I {v:feel} like a child," she said. :: 子どもはあまいカレーが大好きで、今日の私は子どものような気分なの」と母は言いました。
○ 筆者は、母がかぜをひいたので夕食を作った。 :: caught a cold ... so I made dinner とある。
× 筆者は塩と砂糖の両方を入れた。 :: 塩のつもりで砂糖を入れた。
× 父はカレーをほめた。 :: 何も言わず、水をたくさん飲んだ。
○ 母はあまいカレーを気に入った。 :: I like it. とある。
? What did the writer do first? :: The writer washed the vegetables. / The writer cooked the meat. / The writer cut the onions. / The writer drank some water.
? How long did the writer cook the meat and vegetables? :: For thirty minutes. / For thirteen minutes. / For three minutes. / For an hour.
Q Who ate the curry first? :: The writer's father did.
Q Did the writer's mother like the curry? :: Yes, she did.
J 父が水をたくさん飲んだのは、なぜだと考えられますか。 :: カレーがとてもあまかったから。
! onion=玉ねぎ; sugar=砂糖; salt=塩; catch a cold=かぜをひく

# 4 :: The Man and the Desert :: 男と砂漠 :: 物語 :: g1-u10
Musa lived in a small village near a {v:desert}. :: ムサは砂漠の近くの小さな村に住んでいました。
The desert came near the village every {v:year}, and many people left their homes. :: 砂漠は毎年村に近づき、多くの人が家を去りました。
Musa {o:did not leave the village}. :: ムサは村を去りませんでした。
He {f:made|make} many small holes in the hard ground. :: 彼はかたい地面にたくさんの小さな穴をほりました。
*He put old leaves in the holes and waited for the rain. :: 彼は穴に古い葉を入れて、雨を待ちました。
"{o:why do you work for} nothing?" people asked. :: 「なぜむだな仕事をするんだ」と人々はたずねました。
Musa smiled and worked every day. :: ムサはほほえんで、毎日働きました。

The rain {f:came|come} in June. :: 6月に雨が降りました。
The holes kept the {v:water}, and small trees grew from {r:them|（ムサがほった）穴}. :: 穴は水をため、そこから小さな木が育ちました。
Birds came, and they brought more {v:seeds}. :: 鳥が来て、もっと多くの種を運びました。
After twenty years, Musa had a big {v:forest}. :: 20年後、ムサには大きな森がありました。
*The people came back to the village and learned his way. :: 人々は村にもどって、彼のやり方を学びました。
○ 多くの人が村を去った。 :: many people left their homes とある。
× ムサは村の人といっしょに村を去った。 :: did not leave the village とある。
× 雨は8月に降った。 :: in June とあり、6月。
○ 20年後、大きな森ができた。 :: After twenty years ... a big forest とある。
? What did Musa put in the holes? :: Old leaves. / Hard stones. / Small birds. / Sweet fruit.
? Who brought more seeds? :: Birds did. / Children did. / Musa's sons did. / The village people did.
Q When did the rain come? :: It came in June.
Q Did the people come back to the village? :: Yes, they did.
J ムサがほった穴は、雨のあと、どのような役に立ちましたか。 :: 水をためて、そこから木が育った。
J 人々がムサに "Why do you work for nothing?" と聞いたのは、なぜだと考えられますか。 :: かたくかわいた土地に、木が育つとは思えなかったから。 :: He made many small holes in the hard ground.
! village=村; hole=穴; ground=地面; seed=種; brought=bring（持ってくる）の過去形
~ leaves=leaf:葉; come in=-; way=やり方

@g1-u15
# 1 :: My Father at Thirteen :: 父が13歳だったころ :: 家族 :: g1-u14
I found an old picture in a {v:box} yesterday. :: 昨日、箱の中に古い写真を見つけました。
A thin boy {f:was|be} on a big rock with a guitar. :: やせた男の子がギターを持って、大きな岩の上にいました。
"Is this you, Dad?" :: 「これはパパなの？」
"Yes. :: 「そうだよ。
{o:I was thirteen years old} then. :: そのとき13歳だった。
My friends and I {f:were|be} in a rock band." :: 友達とぼくはロックバンドをやっていたんだ。」
*"Were you popular?" I asked, and he laughed. :: 「人気があったの」と私がたずねると、父は笑いました。

"No, we {o:were not good at music}. :: 「いや、音楽はじょうずじゃなかった。
We had only one {v:song}. :: 曲は1つしかなかった。
But one {v:girl} came to our concert every time." :: でも、1人の女の子が毎回コンサートに来てくれたんだ。」
"Was {r:she|毎回コンサートに来た女の子} beautiful?" I asked. :: 「その子はきれいだった？」と私はたずねました。
*"She was kind, and her voice was very loud," he said. :: 「やさしくて、声がとても大きかったよ」と父は言いました。
Just then, a loud {v:voice} came from the kitchen. :: ちょうどそのとき、台所から大きな声がしました。
"Dinner is {v:ready}!" my mother said. :: 「ごはんよ」と母が言いました。
○ 写真の男の子は筆者の父である。 :: "Is this you, Dad?" に "Yes." とある。
× 父のバンドはとても人気があった。 :: 人気をきかれて No と答えている。
× 父のバンドには曲がたくさんあった。 :: only one song とある。
○ ある女の子は、毎回コンサートに来た。 :: came to our concert every time とある。
? How old was the father in the picture? :: He was thirteen. / He was thirty. / He was three. / He was twenty.
? What was the girl's voice like? :: It was loud. / It was quiet. / It was sad. / It was low.
Q Where was the boy in the picture? :: He was on a big rock.
Q Was the father good at music? :: No, he was not.
J 毎回コンサートに来ていた女の子は、だれだと考えられますか。 :: 筆者の母。
! thin=やせた; concert=コンサート; loud=（声が）大きい; be good at=〜が得意である

# 2 :: A Night Without Lights :: 明かりのない夜 :: 体験 :: g1-u14
It {f:was|be} a cold night in January. :: 1月の寒い夜でした。
Suddenly, every light in our town went out. :: 突然、町のすべての明かりが消えました。
The TV was {v:black}, and the heater was cold. :: テレビは真っ暗で、ヒーターは冷たくなりました。
{o:my little brother was afraid}, so I held his hand. :: 弟がこわがったので、私は手をにぎりました。
*My father was at work, and we were alone with our grandmother. :: 父は仕事で、私たちは祖母と3人だけでした。

But Grandma {o:was not afraid at all}. :: でも、おばあちゃんはまったくこわがりませんでした。
"We {f:were|be} poor in my village," she said. :: 「私の村では、みんな貧しかったの」と祖母は言いました。
"Our nights {f:were|be} always dark, but they were warm with stories." :: 「夜はいつも暗かったけれど、お話で温かかったのよ。」
She opened the {v:curtain}. :: 祖母はカーテンを開けました。
The sky was full of {v:stars}! :: 空は星でいっぱいでした。
*We were under one big blanket, and she talked about {r:them|星}. :: 私たちは1枚の大きな毛布に入り、祖母はそれらについて話しました。
At ten, the lights came back. :: 10時に、明かりがもどりました。
"Please turn off the {v:light}, Grandma," my brother said. :: 「おばあちゃん、電気を消して」と弟が言いました。
× それは夏の夜のできごとだった。 :: in January とある。
× 祖母は暗やみをとてもこわがった。 :: was not afraid at all とある。
○ その夜、空には星がたくさん見えた。 :: The sky was full of stars! とある。
○ 明かりは10時にもどった。 :: At ten, the lights came back. とある。
? Who was at work? :: The father was. / The grandmother was. / The brother was. / The writer was.
? What was cold? :: The heater was. / The blanket was. / The tea was. / The TV was.
Q Was the writer's brother afraid? :: Yes, he was.
Q What time did the lights come back? :: They came back at ten.
J 明かりがもどったあと、弟が「電気を消して」と言ったのは、なぜだと考えられますか。 :: もっと星を見たり、祖母の話を聞いたりしたかったから。
! go out=（明かりが）消える; heater=ヒーター; blanket=毛布; turn off=消す; not at all=まったく〜ない

# 3 :: Where Were You, Milk? :: どこにいたの、ミルク :: 物語 :: g1-u14
Last Friday, my cat Milk was not in the {v:house}. :: この前の金曜日、ねこのミルクが家にいませんでした。
Her food {f:was|be} still in the dish. :: えさはまだお皿に残っていました。
I looked under the beds, but {o:she was not there}. :: ベッドの下を見ましたが、そこにもいませんでした。
We {f:were|be} very sad that night. :: その夜、私たちはとても悲しい気持ちでした。

On Saturday, I made twenty {v:posters}. :: 土曜日に、私はポスターを20枚作りました。
*The flower shop, the bakery, and the school were very kind to us. :: 花屋さんもパン屋さんも学校も、私たちにとても親切でした。
On Sunday, Mr. Ota from the fish shop called me. :: 日曜日、魚屋の太田さんから電話がありました。
"{o:is your cat white_and fat}?" he asked. :: 「きみのねこは白くて太っているかい」と彼はたずねました。
"She was {v:thin} on Friday," I said. :: 「金曜日はやせていました」と私は言いました。
"Well, {r:she|（筆者のねこの）ミルク} is not thin now!" :: 「うーん、今はやせていないよ。」
*Milk was behind his shop, and an empty fish box was next to her. :: ミルクは店の裏にいて、となりには空っぽの魚の箱がありました。
I {v:said} sorry to Mr. Ota, but he smiled. :: 私は太田さんにあやまりましたが、彼はほほえみました。
"It was {v:old} fish," he said. :: 「古い魚だったからね」と彼は言いました。
× ミルクは木曜日にいなくなった。 :: Last Friday とあり、金曜日。
○ 筆者はポスターを20枚作った。 :: twenty posters とある。
× ミルクは花屋で見つかった。 :: 魚屋の裏。
× 太田さんはとても怒っていた。 :: he smiled とある。
? Where was Milk on Sunday? :: Behind the fish shop. / Under the bed. / In the bakery. / At school.
? What was next to Milk? :: An empty box. / A white dog. / A poster. / Some flowers.
Q Was Milk in the house last Friday? :: No, she was not.
Q Who called the writer on Sunday? :: Mr. Ota did.
J ミルクが太ったのは、なぜだと考えられますか。 :: 魚屋の（箱の）魚を食べたから。
! empty=空の; bakery=パン屋; thin=やせた; fat=太った

# 4 :: A School Long Ago :: 昔の学校 :: 歴史 :: g1-u14
Our school is one hundred {v:years} old this year. :: 私たちの学校は、今年で100歳になります。
Mr. Hara {f:was|be} a student here seventy years ago. :: 原さんは70年前、ここの生徒でした。
Yesterday, he came to our {v:class} and talked about the old days. :: 昨日、原さんは私たちの授業に来て、昔のことを話してくれました。
"The classrooms {f:were|be} cold in winter. :: 「冬の教室は寒かったです。
*We were sixty students in one small room, so we were warm!" :: 小さな1部屋に生徒が60人いたので、温かかったのですよ。」

"{o:what was your favorite subject}?" I asked. :: 「好きな教科は何でしたか」と私はたずねました。
"{r:It|原さんの好きな教科} was science. :: 「理科でした。
But we {o:did not have many books}. :: でも、本があまりありませんでした。
Our {v:teacher} was our book. :: 先生が私たちの本だったのです。
*He was young, and he knew every star and every flower." :: 先生は若くて、すべての星と花を知っていました。」
Mr. Hara gave an old {v:notebook} to our school. :: 原さんは、古いノートを学校にくれました。
The pages were yellow, but his pictures of flowers were still beautiful. :: ページは黄色くなっていましたが、花の絵は今も美しいままでした。
○ この学校は、今年100周年である。 :: one hundred years old this year とある。
× 原さんの学級には、生徒が16人いた。 :: sixty とあり、60人。
× 昔、学校には本がたくさんあった。 :: did not have many books とある。
○ 原さんの先生は、星や花にくわしかった。 :: knew every star and every flower とある。
? What was Mr. Hara's favorite subject? :: It was science. / It was math. / It was music. / It was English.
? What did Mr. Hara give to the school? :: A notebook. / A flower. / A picture book. / A desk.
Q When was Mr. Hara a student at the school? :: He was a student there seventy years ago.
Q Were the classrooms cold in winter? :: Yes, they were.
J 原さんが「先生が私たちの本だった」と言ったのは、なぜですか。 :: 本があまりなく、（星や花など）何でも知っている先生から学んだから。
J 原さんは子どものころ、どのように学んでいたと考えられますか。 :: 自分で花の絵をかくなど、熱心に学んでいた。 :: his pictures of flowers were still beautiful
! favorite=大好きな; subject=教科; long ago=昔

@g1-u16
# 2 :: What Were You Doing at Eight? :: 8時に何をしていましたか :: 会話 :: g1-u14
Mother: Who {f:ate|eat} my cake? :: 母：だれが私のケーキを食べたの。
Mother: It was in the kitchen at {v:eight} last night. :: 母：昨夜8時には台所にあったのよ。

Ren: {o:I was taking a bath} at eight. :: レン：ぼくは8時にはおふろに入っていたよ。

Mother: What {f:were you doing|you do}, Aoi? :: 母：アオイ、あなたは何をしていたの。

Aoi: I was {v:talking} with Yui on the phone. :: アオイ：ユイと電話で話していたわ。
*Aoi: She was crying about her test, so we talked for an hour. :: アオイ：ユイがテストのことで泣いていたから、1時間話したの。

Mother: Then what about your father? :: 母：じゃあ、お父さんは？

Ren: He {o:was sleeping on the sofa}. :: レン：ソファで寝ていたよ。

*Aoi: No, he was not sleeping, and the TV was not on! :: アオイ：ううん、寝ていなかったし、テレビもついていなかったわ。

Father: Good {v:morning}, everyone. :: 父：みんな、おはよう。
Father: What are you talking about? :: 父：何の話をしているんだい。

Mother: You have some white cream on your {v:nose}, dear. :: 母：あなた、鼻に白いクリームがついているわよ。

Father: Oh, {r:this|（父の鼻についている）白いクリーム} is not cake. :: 父：ああ、これはケーキじゃないよ。

Ren: Dad, nobody said the {v:word} "cake"! :: レン：パパ、だれも「ケーキ」なんて言っていないよ。
× 昨夜8時、レンは電話をしていた。 :: レンはおふろに入っていた。電話はアオイ。
○ アオイはユイと1時間話した。 :: we talked for an hour とある。
× ユイはうれしくて電話してきた。 :: テストのことで泣いていた。
○ 父の鼻にはクリームがついていた。 :: some white cream on your nose とある。
? What was Ren doing at eight? :: He was taking a bath. / He was eating cake. / He was watching TV. / He was sleeping.
? Who ate the cake? :: The father did. / Ren did. / Aoi did. / Yui did.
Q What was Yui crying about? :: She was crying about her test.
Q Was the father sleeping on the sofa? （アオイの話から） :: No, he was not.
J 父がケーキを食べたとわかった手がかりを、2つ書きなさい。 :: 鼻にクリームがついていたこと。だれもケーキと言っていないのに、父が「ケーキ」と言ったこと。
! cream=クリーム; nobody=だれも〜ない

# 3 :: The Drawing on the Train :: 電車の中の絵 :: 体験 :: g1-u14
Yesterday afternoon, I {f:was sitting|sit} on a train. :: 昨日の午後、私は電車ですわっていました。
Many people {f:were looking|look} at their phones. :: 多くの人が電話を見ていました。
They {o:were not talking_or smiling}. :: 彼らは話も、笑いもしていませんでした。
A baby was crying, and her mother was very {v:tired}. :: 赤ちゃんが泣いていて、お母さんはとてもつかれていました。
*Near them, an old man was drawing in a small notebook. :: 2人の近くで、お年寄りの男性が小さなノートに絵をかいていました。

{o:what was he drawing}? :: 彼は何をかいていたのでしょう。
I stood up and looked at the {v:notebook}. :: 私は立ち上がって、ノートを見ました。
In the picture, the baby was {v:laughing}! :: 絵の中で、赤ちゃんは笑っていました。
*The mother was singing, and the other people were listening to her. :: お母さんは歌っていて、ほかの人たちはそれを聞いていました。
At the next {v:station}, the man gave {r:it|（男性がかいた）絵} to the mother and got off the train. :: 次の駅で、男性はそれをお母さんにあげて、電車を降りました。
She looked at the picture for a long time. :: お母さんは長い間、その絵を見ていました。
Then she began a quiet {v:song}. :: それから、静かに歌い始めました。
The people around her were not looking at their phones then. :: そのとき、まわりの人たちはもう電話を見ていませんでした。
○ 男性はノートに絵をかいていた。 :: drawing in a small notebook とある。
× 絵の中の赤ちゃんは泣いていた。 :: the baby was laughing とある。
× 男性は絵を筆者にくれた。 :: お母さんにあげた。
○ お母さんは電車の中で歌い始めた。 :: she began a quiet song とある。
? What were many people looking at? :: Their phones. / The old man. / The sea. / Their books.
? What was the mother doing in the picture? :: She was singing. / She was crying. / She was sleeping. / She was drawing.
Q Who was drawing on the train? :: An old man was.
Q Was the baby laughing in the picture? :: Yes, she was.
J 絵のとおりになったことを、1つ書きなさい。 :: （例）お母さんが歌ったこと。／まわりの人が歌を聞いた（電話を見なくなった）こと。
J 男性は、お母さんにどのような気持ちを伝えたかったと考えられますか。 :: （例）つかれているお母さんを、元気づけたいという気持ち。 :: her mother was very tired / the baby was laughing
! draw=（線で絵を）かく; get off=降りる; began=begin（始める）の過去形

# 4 :: Snow on the Stage :: 舞台の雪 :: 学校生活 :: g1-u15
Our class was doing a play at the school {v:festival}. :: 私たちのクラスは、文化祭で劇をしていました。
It was a story about a winter night. :: それは冬の夜の話でした。
I {f:was playing|play} the part of an old tree, so I had no words. :: 私は古い木の役を演じていたので、せりふがありませんでした。
{o:I was just standing on} the stage. :: 私はただ舞台に立っていました。
*Mai and Jun were talking about the cold wind, and I was holding a bag of paper snow. :: マイとジュンは冷たい風について話していて、私は紙の雪の袋を持っていました。

Suddenly, Jun stopped. :: 突然、ジュンがだまりました。
His face was {v:white}. :: 彼の顔は真っ白でした。
He {o:did not remember the next} words! :: 彼は次のせりふを思い出せなかったのです。
Everyone {f:was waiting|wait} for {r:him|ジュン}. :: みんなが彼を待っていました。
I {v:opened} the bag, and a lot of snow came down on us. :: 私が袋を開けると、たくさんの雪が私たちの上に降ってきました。
*Mai said, "Look, the old tree is talking to us with snow!" :: マイは「見て、古い木が雪で私たちに話しかけているわ」と言いました。
Jun smiled and remembered his {v:words}. :: ジュンはほほえんで、せりふを思い出しました。
After the play, people {f:were talking|talk} about the kind tree. :: 劇のあと、人々はやさしい木のことを話していました。
× 筆者には、せりふがたくさんあった。 :: I had no words とある。
○ ジュンは舞台の上で、せりふを忘れた。 :: did not remember the next words とある。
× 本物の雪が舞台に降ってきた。 :: 袋に入った紙の雪。
○ マイは、とっさに言葉を作って言った。 :: 雪に合わせて「古い木が話しかけている」と言った。
? What part did the writer play? :: An old tree. / A cold wind. / A young man. / A winter bird.
? What was in the bag? :: Paper snow. / Real snow. / Old clothes. / White flowers.
Q What was the writer holding? :: The writer was holding a bag of (paper) snow.
Q Did Jun remember his words after the snow? :: Yes, he did.
J 筆者は、なぜ袋を開けたのだと考えられますか。 :: せりふを忘れたジュンを助けるため。
! play=劇; stage=舞台; part=役; suddenly=突然

@g1-u17
# 3 :: The Smallest Museum in Town :: 町の小さな博物館 :: 紹介 :: g1-u16
There {f:is|be} a very small museum in my town. :: 私の町には、とても小さな博物館があります。
It is in an old red phone {v:box}! :: それは古い赤い電話ボックスの中にあるのです。
{o:there are three shelves in} it, and there is one light. :: 中にはたなが3つあり、明かりが1つあります。
*There is not a clerk, and there are no tickets. :: 係の人はいませんし、チケットもありません。

Last month, there {f:were|be} old toys on the shelves. :: 先月、たなには古いおもちゃがありました。
This month, there are {v:letters} from children. :: 今月は、子どもたちからの手紙があります。
They wrote them to their grandparents. :: 祖父母にあてて書いたものです。
Yesterday, a woman was reading {r:one|（子どもが書いた）手紙} in the box. :: 昨日、1人の女性がボックスの中で1通読んでいました。
*There were tears in her eyes, but she was smiling. :: 目には涙がありましたが、彼女はほほえんでいました。
"My granddaughter {v:wrote} this," she said. :: 「これは孫娘が書いたの」と彼女は言いました。

{o:are there any small museums} in your town? :: あなたの町に小さな博物館はありますか。
You do not {v:need} a big building. :: 大きな建物は必要ありません。
You only need a box and a good {v:idea}. :: 箱が1つと、よい考えがあればいいのです。
○ 博物館は、古い電話ボックスの中にある。 :: in an old red phone box とある。
× 博物館に入るにはチケットがいる。 :: there are no tickets とある。
× 今月は古いおもちゃが置いてある。 :: おもちゃは先月。今月は手紙。
○ 女性が読んだ手紙は、孫娘が書いたものだった。 :: My granddaughter wrote this. とある。
? How many shelves are there in the museum? :: There are three. / There is one. / There are two. / There are ten.
? What was on the shelves last month? :: Old toys. / Letters. / Old phones. / Tickets.
Q Is there a clerk in the museum? :: No, there is not.
Q What was the woman doing in the box yesterday? :: She was reading a letter.
J 筆者は、博物館を作るのに何が必要だと言っていますか。 :: 箱1つと、よい考え。
J 女性の目になみだがあったのは、なぜだと考えられますか。 :: 孫が書いてくれた手紙を読んで、うれしかったから。 :: My granddaughter wrote this
! shelves=shelf（たな）の複数形; clerk=係の人; tear=涙; granddaughter=孫娘; building=建物

# 4 :: A Hole in the Wall :: 壁の穴 :: 物語 :: g1-u16
{o:there was a small hole} in the wall of my room. :: 私の部屋の壁に小さな穴がありました。
I was {v:cleaning} my room, and I found it behind my bed. :: 部屋をそうじしていて、ベッドの後ろで見つけたのです。
"Is there a {v:mouse} in it?" I thought. :: 「中にネズミがいるのかな」と私は思いました。
I looked into it with a light. :: 私は明かりを持って中をのぞきました。
There was not a mouse, but {o:there was a piece of} paper. :: ネズミはいませんでしたが、紙が1枚ありました。

*"Hello. There are two trees in the garden, and there is a box under the small one." :: 「こんにちは。庭に木が2本あって、小さいほうの木の下に箱があります。」
I ran to the {v:garden}. :: 私は庭へ走りました。
There {f:were|be} two big trees there. :: そこには大きな木が2本ありました。
The {v:paper} was very old, so the small tree was not small now! :: その紙はとても古かったので、小さな木はもう小さくなかったのです。
I worked for an hour, and I {f:found|find} a blue box. :: 私は1時間作業して、青い箱を見つけました。
*There were ten old marbles in it, and there was one more letter. :: 中には古いビー玉が10個と、もう1通の手紙がありました。
"{r:They|（箱に入っていた）10個のビー玉} are yours now. :: 「それらはもうあなたのものです。
Please {v:write} a new letter for the next child." :: 次の子どものために、新しい手紙を書いてください。」
○ 穴はベッドの後ろにあった。 :: behind my bed とある。
× 穴の中にはネズミがいた。 :: There was not a mouse とある。
× 箱は家の中にあった。 :: 庭の木の下にあった。
○ 箱の中には、ビー玉が10個入っていた。 :: ten old marbles とある。
? What did the writer find in the hole? :: A piece of paper. / A mouse. / A marble. / A light.
? How many trees were there in the garden? :: There were two. / There was one. / There were ten. / There were three.
Q What color was the box? :: It was blue.
Q Were there any letters in the box? :: Yes, there was one.
J 手紙に「小さい木」とあったのに、庭の木が2本とも大きかったのはなぜですか。 :: 手紙が書かれてから長い年月がたち、小さかった木が大きくなっていたから。
! hole=穴; mouse=ネズミ; marble=ビー玉; a piece of paper=1枚の紙
`);
