

const characters = [
    {
        name: "九条和也",
        english: "理系ネット弁慶男",
        listImage: "images/kujyo.jpg",
        images: ["images/normal.jpg", "images/if.jpg"],
        states: ["通常", "IF"],
        catch: "神社の息子",
        detail: `高校２年生。神社の息子。
青春を冷笑している。オタク。
ネットやネットミームにも詳しい。
数学が得意で、偏差値は68。
12歳の従妹の家庭教師をしている。
おじいちゃんっ子。
父親とはウマが合わず仲が悪い。`
    },
    {
        name: "神谷朔一",
        english: "KAMIYA SAKUICHI",
        listImage: "images/sakuichi.jpg",
        images: ["images/death.jpg", "images/alive.jpg"],
        states: ["死後", "生前"],
        catch: "幽霊のお兄さん",
        detail: `なぜか九条和也にしか姿が見えない。
関東大震災の火災で大火傷を負い、
顔の左側に火傷跡がある。九条の神社に住み着いている。
九条和也の先祖に手当を受けるが、
負った傷で命を落としてしまう。
ズル賢く嘘をつくのが得意で商売上手。
面倒見が良く、人をからかったり笑わせたりする。
女の子を口説くのが上手い。姉がいる。`
    },
    {
        name: "みゆちゃん",
        english: "MIYU",
        listImage: "images/miyu.jpg",
        images: ["images/now.jpg", "images/future.jpg"],
        states: ["現在", "未来"],
        catch: "九条の従姉妹",
        detail: `滝沢美夢。友達がたくさんいる。
九条和也の家に入り浸っており、懐いている。
九条をいじったりからかうことが好き。
可愛いものが大好き。`
    },
    {
        name: "鈴木",
        english: "SUZUKI",
        listImage: "images/suzuki.jpg",
        images: ["images/summer.jpg"],
        states: ["花火と鈴木"],
        catch: "九条の親友",
        detail: `鈴木晴彦。九条和也の親友。
アニメや漫画が好きで絵が上手い。
クラスの全員から愛されている。
要領がよく頭もいい。
特に脚が早く、リレーでアンカーを任される。
小学生の頃「瞬足の鈴木」という異名がついた。
ピザ屋でバイトしている。バイクが好き。`
    },
    {
        name: "カスミさん",
        english: "KASUMI",
        listImage: "images/kasumi.jpg",
        images: ["images/kasumi.jpg"],
        states: [""],
        catch: "朔一の姉。",
        detail: `神谷香澄。２４歳。朔一と共に呉服屋を経営している。
真面目で頑固な部分がある。不真面目な朔一に呆れながらも、商売の上手い朔一を尊敬している。関東大震災後も存命しており、一年後には幼馴染と結婚した。`
    },
    {
        name: "ふゆごもりZ",
        english: "FUYUGOMORI Z",
        listImage: "images/fuyugomori.jpg",
        images: ["images/bokki.jpg"],
        states: [""],
        catch: "九条くんの黒歴史の配信活動用の名前。",
        detail: `九条くんが昔使っていたネット上の名義。
「暗黒御神木」というホームページを作ってお悩み相談に乗ったりしていた。
それへのお賽銭でお金を稼いでいた。
たまに配信もしていた。黒歴史らしい。`

    },
    {
        name: "母",
        english: "MOTHER",
        listImage: "images/mother.jpg",
        images: ["images/mom.JPG"],
        states: [""],
        catch: "お母さん",
        detail: `
九条琴子。170cm。A型。しっかりした賢い女性。ちゃんと自分の軸を持っており、冷静だが少しプライドが高い。スレンダー高身長の狐顔の美人。九条くんが小学5年生の時に白血病で死んでしまう。`
    },
    {
        name: "父",
        english: "FATHER",
        listImage: ["images/father2.JPG", "images/f3.JPG"],
        images: ["images/father2.JPG", "images/f3.JPG"],
        states: ["現在", "未来"],
        catch: "お父さん",
        detail: `
九条雅也。181cm。B型。外では愛想が良く仕事ができる。大企業に勤めており、
会社の近くの賃貸を借りて働いているため、あまり家に帰ってこない。
和也と少し険悪な関係。
頑固で論理的。価値観が少し古い。不器用だが優しい面もある。
`
    },
    {
        name: "腹違いの妹",
        english: "HALF SISTER",
        listImage: "images/half-sister.jpg",
        images: ["images/sister.PNG"],
        states: [""],
        catch: "再婚相手の娘。",
        detail: `九条くんの腹違いの妹。
橋本真凜。12歳差。痩せ型。
母親と二人暮らししている。
控えめな性格。紺くらいの青髪。
趣味はライブに行くこと。
父親からの養育費があるのでお金には困っていない。
母親が感情的で少し険悪な関係。
母親のことは好き。
みゆちゃんと仲良し。
母親と喧嘩した時に九条くんの家に来る.
すっぴんが九条そっくりらしい。複雑。`
    },
    {
        name: "メルティスちゃん",
        english: "九条くんが作ったキャラクター",
        listImage: "images/meltis.jpg",
        images: ["images/melt2.JPG"],
        states: [""],
        catch: "心の支え",
        detail: `九条くんが小さい頃に作ったキャラクター。
        魔法が使えて世の中の悪を倒しているらしい。
        萌えキャラが作りたかっただけで別にタイプではないらしい。
        かつてはイマジナリーフレンドだった。`
    },
    {
        name: "IF九条",
        english: "KUJO KAZUYA - IF",
        listImage: "images/kujyo-if.jpg",
        images: ["images/if3.JPG"],
        states: ["IF"],
        catch: "IF世界の九条。",
        detail: `朔一に出会わなかった世界線の九条。
        母親が亡くなり猫を殺されてからずっと一人だった。
        ダークウェブをいじっている。色んな業者との繋がりがある。
みゆちゃんからは少し怖がられている。父親を殺したいほど嫌っている。
        通常と違い何も支えることはできていないが祖父を大切に想っている。`
    },
    {
        name: "現パロ朔一",
        english: "KAMIYA SAKUICHI",
        listImage: "images/sakuichi-modern.jpg",
        images: ["images/genparo.jpg"],
        states: ["現代"],
        catch: "彫り師",
        detail: `現代に生きていた世界線の朔一。
        九条くんの近所に住んでいたため、九条家とは家族ぐるみの付き合い。
        現代だと6歳差。
        高校を卒業してすぐ彫り師になった。
OLの姉がいる。たまに偵察に来るらしい。彼女はいない。
みゆちゃんの初恋。この世界線では九条と鈴木は幼馴染。`
    },
    {
        name: "おじいちゃん",
        english: "九条の祖父",
        listImage: "images/sakuichi-modern.jpg",
        images: ["images/jii.jpg"],
        states: ["現代"],
        catch: "じいちゃん",
        detail: `九条浩。（くじょうひろし）。妻の名前（九条祖母）は九条文子（くじょうふみこ）祖母の旧姓は安藤。
        誰よりも大人で穏やかで優しい性格。怒った姿は誰も見たことがないらしい。
        趣味は盆栽。昔から幽霊がうっすら見える。
        腰を痛めている。九条に看護されていたので健康に生きている。
        IFでも通常でも九条くんのことを大切に想っている。
        しかし優しすぎて子育ては向いていない。`
    }
    
];




const menuItems = [
    { label: "HOME", url: "index.html", page: "home" },
    { label: "暗黒御神木", url: "https://simokitazawaankoku.neocities.org/", page: "ankoku" },
    { label: "アルバイトについて", url: "subpage.html?page=sighting", page: "sighting" },
    { label: "神社レビュー", url: "subpage.html?page=bbs", page: "bbs" },
    { label: "おみくじ", url: "subpage.html?page=game", page: "game" },
    { label: "キャラ詳細情報", url: "subpage.html?page=gallery", page: "gallery" },

];

function createHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const params = new URLSearchParams(location.search);
    const currentPage = document.body.dataset.page === "home"
        ? "home"
        : params.get("page");

    header.innerHTML = `
        <nav class="site-nav">
            <div class="nav-row">
                ${menuItems.map(item => `
                    <a href="${item.url}"
                       class="${currentPage === item.page ? "current" : ""}">
                       ${item.label}
                    </a>
                `).join("")}
            </div>
        </nav>

        <div class="welcome-bar">
            <strong>ようこそ</strong>
    深森神社公式サイトです。
            <span class="welcome-extra">深森神社</span>
        </div>

        <header class="heading">
            
          
        </header>
    `;
}



let currentCharacter = 0;
let currentImageIndex = 0;

function showProfile(index) {
    const character = characters[index];
    if (!character) return;

    currentCharacter = index;
    currentImageIndex = 0;

    document.getElementById("list").hidden = true;
    document.getElementById("profile").hidden = false;

    renderProfile();
    window.scrollTo({ top: 0, behavior: "smooth" });
}


function renderProfile() {
    const character = characters[currentCharacter];
    const canSwitch = character.images.length > 1;
    const image = character.images[currentImageIndex];
    const state = character.states[currentImageIndex] || "";

    document.getElementById("profileContent").innerHTML = `
        <div class="profile-top">
            <div class="profile-image-area">
                <img
                    src="${image}"
                    alt="${character.name}"
                    class="${canSwitch ? "switchable" : ""}"
                    ${canSwitch ? 'onclick="switchImage()"' : ""}
                >
                ${canSwitch ? `
                    <div class="image-hint">画像をクリックで切り替え</div>
                    <div class="image-state">${state}</div>
                ` : ""}
            </div>

            <div class="profile-info">
                <div class="english">${character.english}</div>
                <h2>${character.name}</h2>
                <div class="catch">${character.catch}</div>
            </div>
        </div>

        <div class="detail">${escapeHTML(character.detail)}</div>

        <div class="profile-back">
            <button type="button" onclick="showList()">←戻る</button>
        </div>
    `;
}

function switchImage() {
    const character = characters[currentCharacter];
    if (!character || character.images.length < 2) return;

    currentImageIndex =
        (currentImageIndex + 1) % character.images.length;

    renderProfile();
}

function showList() {
    document.getElementById("profile").hidden = true;
    document.getElementById("list").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
}



function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}




const pageData = {
    ankoku: {

    },

    sighting: {
        title: "★深森神社　アルバイト募集のお知らせ★",
        marquee: "★ご祈祷をご希望の方へ★ご予約制になっております。※混雑時はクク数名合同。5000円〜になります。",
        ghost: true,
        content: `
            <h3>奉仕内容</h3>
            <p>
境内や社務所清掃、授与品の頒布、受付など。
専門の知識や資格は必要ありませんのでご安心ください。<P>
<h3>奉仕時間</h3>
<h3>>午前9時〜後17時（休憩有）</h3>
交通費は支給します。土日に入れる方大歓迎⭐︎
<P>青梅駅から徒歩４分。<P>

<h3>応募条件⭐︎</h3>
高校生以上、未婚の健康な男女。
日程はシフト制です。住み込みで働くことも可能。客間を貸します。そこから通学・通勤ok。</p>
            

           
            
        `
    },

    bbs: {
        title: "深森神社のレビュー",
        marquee: "幽霊の目撃情報が多発しておりますが悪いやつではないので大丈夫です。うちは心霊スポットではないのでSNSなどに無断で写真を載せるのはご遠慮ください。",
        content: `
            <p>参拝者による口コミ・レビュー記録。</p>
            <p class="page-note">※このページは閲覧専用です。投稿フォームはありません。</p>

            <div class="review">
                <div class="review-title">境内が静かで落ち着きます</div>
                <div class="review-stars">★★★★★</div>
                <div class="review-meta">投稿者：匿名 / 2009.9.11</div>
                <p class="review-body">
                    人が少なく、ゆっくり参拝できました。
                    空気も澄んでいて気持ちよかったです。
                </p>
            </div>

            <div class="review">
                <div class="review-title">お守りがかわいい</div>
                <div class="review-stars">★★★★☆</div>
                <div class="review-meta">投稿者：参拝者 / 2011.8.12</div>
                <p class="review-body">
                    100年以上もの歴史を持つ「深森神社」。
由緒ある武士・九条昇竜の子孫が、かつて僧侶より引き継ぎ、代々大切に受け継いできた神社だそうです。

大変荘厳で趣のある場所で、境内の空気も澄み渡っており、とても素晴らしかったです。
日々の喧騒を忘れ、心穏やかなひとときを過ごすことができました( ´∀｀)

またぜひ参拝に訪れたいと思いますm(_ _)m
                </p>
            </div>

            <div class="review">
                <div class="review-title">絶対なんかいる</div>
                <div class="review-stars">★★☆☆☆</div>
                <div class="review-meta">投稿者：匿名 / 2010.10.19</div>
                <p class="review-body">
                    夕方に参拝しました。
                    誰もいないはずなのに、後ろから何かに声をかけられました。男の声だった。
                    マジで怖いw
                </p>
            </div>

            <div class="review">
                <div class="review-title">息子さんが親切でした</div>
                <div class="review-stars">★★★★★</div>
                <div class="review-meta">投稿者：匿名 / 2011.10.25</div>
                <p class="review-body">
                    道に迷っていたところ、お母様と息子さんに親切に案内していただきました。
                    ありがとうございました‼︎小さいのにすごいΣ੧(❛□❛✿)
                </p>
            </div>

            <div class="review">
                <div class="review-title">色々改修工事した方がいい</div>
                <div class="review-stars">★★★☆☆</div>
                <div class="review-meta">投稿者：名無し / 2015.11.02</div>
                <p class="review-body">
                自販機壊れててなんとかして..いい神社だと思うからさあ。

            </div>

            <div class="review">
                <div class="review-title">青梅市の憩いの場</div>
                <div class="review-stars">★★★★★</div>
                <div class="review-meta">投稿者：匿名 / 2020
                .11.08</div>
                <p class="review-body">
                    神主？のおじいさんが親切でした。また来ます(^ ^)
                </p>
            </div>

            <div class="review">
                <div class="review-title">また来ます</div>
                <div class="review-stars">★★★★★</div>
                <div class="review-meta">投稿者：匿名 / 2021.11.11</div>
                <p class="review-body">
                    なんか猫多い神社だった。階段きついけどリハビリなる。
                    




                </p>
            </div>
        `
    },

    game: {
        title: "おみくじ",
        marquee: "★神社の豆知識★真ん中は神様の通り道★参道は神様の通る場所なので端を歩きましょう。",
        content: `
            <p></p>
            <p>あなたの今日の運勢は……？(^｡^)</p>

            <div style="text-align:center;">
                <button class="game-button" onclick="playFortune()">
                    おみくじを引く
                </button>
            </div>

            <div id="fortuneResult"></div>
        `
    },

    gallery: {
        title: "設定資料室",
        marquee: "★初詣のお知らせ★混み合うのでお参りは１列でお並びください。１２月２０日より新年分のお札、お守りへと切り替えます。",
        content: `
       
            <h2>
       
        </div>


            <a class="archive-item" href="subpage.html?page=shrine">
                
                <span class="archive-name">神社・部屋、家、
        呉服店についての資料</span>
                
            </a>

            <a class="archive-item" href="subpage.html?page=kujo">
               
                <span class="archive-name">九条和也について</span>
             
            
            
            </a>

            <a class="archive-item" href="subpage.html?page=sakuichi">

                <span class="archive-name">神谷朔一について</span>

            </a>

            <a class="archive-item" href="subpage.html?page=suzuki">

                <span class="archive-name">鈴木晴彦について</span>
               
            </a>

            <a class="archive-item" href="subpage.html?page=miyu">

                <span class="archive-name">みゆちゃんについて</span>

            </a>

            <a class="archive-item" href="subpage.html?page=parents">
                
                <span class="archive-name">父親と母親の関係について</span>
               
            </a>

            <a class="archive-item" href="subpage.html?page=kasumi">
               
                <span class="archive-name">カスミさんについて</span>

            </a>

            <a class="archive-item" href="subpage.html?page=modern">

                <span class="archive-name">現パロの関係性</span>

            </a>

        </div>
    `
    },

    shrine: {
        title: "深森神社について",
        marquee: "★ FILE 001 / MIMORI SHRINE ★",
        content: `
    <div class="archive-detail">

       

        <h2>神社の外観</h2>

        <div class="archive-photo">
            <img src="images/jinnjya.jpg" alt="深森神社の外観">
            <p>深森神社 外観</p>
            <div class="archive-photo">
            <img src="images/78.jpg" alt="深森神社の外観">
                <div class="archive-photo">
            <img src="images/89.jpg" alt="深森神社の外観">
                 <div class="archive-photo">
            <img src="images/99.jpg" alt="深森神社の外観">
                 <div class="archive-photo">
            <img src="images/77.jpg" alt="深森神社の外観">
        </div>

        <p>
            
            簡易ですみません泣　全体図です
        </p>

       

        <hr>

        <h2>02. 九条くんの家の外観</h2>
<div class="archive-photo">
            <img src="images/ie.PNG" alt="深森神社の外観">
            
            <img src="images/222.jpg" alt="深森神社の外観">
        <p>
           
        ろくな資料がなかったので順次追加します泣すみません
        </p>

        <h3>神社の間取り</h3>
<div class="archive-photo">
            <img src="images/jinnjya2.PNG" alt="深森神社の外観">
      
        </div>

        <hr>
  <h2>家の間取り</h2>
  <div class="archive-photo">
            <img src="images/madori1.PNG" alt="深森神社の外観">
             <P>一階</P>
<div class="archive-photo">
            <img src="images/madori2.PNG" alt="深森神社の外観">
            <P>２階</p>
        <h2>03. 九条和也の部屋</h2>

        <div class="archive-photo">
            <img src="images/32.jpg" alt="九条和也の部屋">
            <div class="archive-photo">
            <img src="images/h.jpg" alt="九条和也の部屋">
            <div class="archive-photo">
            <img src="images/t.jpg" alt="九条和也の部屋">
                <div class="archive-photo">
            <img src="images/111.jpg" alt="九条和也の部屋">
            <p>九条和也 私室</p>
        </div>
        <hr>
         <h2>神谷屋呉服店について</h2>
<div class="archive-photo">
            <img src="images/q.PNG" alt="深森神社の外観">
              <h2>家の間取り</h2>
  <div class="archive-photo">
            <img src="images/qq.PNG" alt="深森神社の外観">
          <div class="archive-photo">
   <img src="images/qqq.PNG" alt="深森神社の外観">
        
        

        <p>
            簡易すぎてすみません、３dのソフトはblenderです
        </p>


    </div>
    `
    },

    kujo: {
        title: "九条和也についての詳細プロフィール",
        marquee: "★ CHARACTER FILE / KUJO ★",
        content: `
        <div class="archive-detail">
            
            <p>
九条 和也

<P>生年月日： 1月24日<P>
<P>血液型： B型<P>
<P>出身： 東京都青梅市、神社の息子。<P>
<P>MBTI： INTJ<P>
<P>家庭環境：祖父と父親と二人暮らし。父親は滅多に家に帰ってこない。たまに従姉妹が遊びにきて、勝手に部屋を占領されたりしている。母親は既に他界している。

謎のプライドでメガネを頑なに付けない。視力は左目が0.2で乱視。右目が0.6なのでメガネが無くても耐えている。
<P>学歴： 公立小学校→公立中学校→公立高校
→一橋大学<P>
<P>京都大学を受験するも不合格。後期試験を経て晴れて一橋大学へ進学。高校の偏差値は50程度。朝が弱いため近所の高校を選んだ。
自分の知性に対して過剰な自信を持っているわけではなく、他人を学力や知識で見下すこともない。引くことはあるが、相手を馬鹿にするような態度は取らない。<P>

<P>小学校時代：可もなく不可もない幼少期を過ごす。静かめだったが友達はいた。算数が得意で音楽が苦手だった。背が高かったので黒板係だった。小学五年生の時に母親が病死、父親が再婚して、朔一と出会う。<P>

<P>中学校時代：バスケ部に勧誘されて入るものの、ノリに着いていけず1ヶ月で退部した。数人しか友達しかおらず、変わらず静かな学生時代を過ごす。その頃から朔一が見えなくなる。中学2年生になった頃、お金が欲しいという願望で自作のホームページを作成して匿名でネット活動を始める。3年生に上がる時に恥ずかしくなり、ネットの活動をやめた。
断ったが卒業前に美術部の女子に告白される。疑いの気持ちと嬉しい気持ちの両方に邪魔されて誰にも言っていない。<P>

<P>高校時代：成績が良く、特進コースに在籍していた。特進コースで鈴木と出会い、オタク趣味が合うという理由で話しかけられて仲良くなる。影で女子から少しだけ人気があったが、目付きと愛想が悪いのでそこまでだった。特に目立たず静かな学生時代を過ごすが、彼なりに青春を謳歌した。従姉妹の家庭教師を始める。<P>

大学生： 入学してすぐ神職を継ぐ。父親とも向き合えるようになり、コミュ障は治っていないものの普通に人と話せるようになった。副職兼アルバイトの代わりにプログラミングやIT系の仕事をするようになる。最初はヨッ友しかいなかったが、段々大学で仲のいい友達が何人かできる。特にバンドマンの友人に気に入られる。タバコを勧められるもあまりハマれなかった。祖父が病院通いになる。<P><P>

外見・髪型： 前髪が異様に長い。 (ルルーシュというキャラクターに憧れているから。)<P>
<P>また、美容院で店員と会話することを避けるためできるだけ美容院には行かず千円カットで済ませている。<P>

<P>スマートフォン： Androidの最新型を使用。<P>

<P>好きな食べ物： 親子丼、味噌汁。<P>
<P>好きなもの： スイーツ、お菓子などの甘いもの。<P>
<P>好きなアニメ： 進撃の巨人、ヴィンランド・サガ、など<P>
<P>好きなジャンル： ライトノベル系の作品を好むと思われがちだが、実際には戦闘系を好む。<P>

</p>
        
        </div>
    `
    },

    sakuichi: {
        title: "神谷朔一について",
        marquee: "★ CHARACTER FILE / KUJO ★",
        content: `
        <div class="archive-detail">
            <p>神谷 朔一</p>

<p>生年月日： 1902年（明治35年）2月20日</p>

<p>出身： 東京府東京市神田区。<br>
呉服屋を営む家の長男として生まれる。<br>
学業： 尋常小学校→旧制中学校。<br>
15歳の頃に両親を亡くし、学費を払えず中退を考えるが、実家と親交のあった神社の神職
(九条くんの先祖)から学費の援助を受け、無事に卒業する。以後は姉と呉服屋を切り盛りしながら独学を続ける。</p>

<p>最期：21歳の頃、関東大震災によって大火傷を負う。偶然店を訪れていたかつて学費を援助してくれた神社の神職(九条くんの先祖)に救助され、治療を受けるも、火傷が原因で死亡する。</p>

<p>志望： 国文学者<br>
好きな作家： 有島武郎、谷崎潤一郎<br>
好きな食べ物： ようかん、カステラなどの甘いもの<br>
好きなもの： 酒。酒なら種類を問わず好む。</p>

<p>家族： 両親、姉。15歳の頃に父を肺炎で亡くし、母もほどなくして病死。19歳の姉と二人で実家の呉服屋を継ぎ、生計を立てることになる。</p>

<p>器用貧乏な性格で、何事もそれなりにこなす器用さを持つ。特に口が上手く、人の懐に入り込んで相手の心を掴むことが昔から得意。朔一が呉服屋を手伝うようになってからは店の売上が急激に伸び、やがて朔一目当てに通う常連客まで現れるようになる。</p>

<p>よく女性から好かれるが、本人はこれまで本気で誰かを好きになったことがない。人を騙したり、都合のいい嘘をついたりすることにも長けている一方で倫理観に欠けた行動はしない。<br>
だが不真面目でどれだけ手を抜けるか工夫している。</p>

<p>実は国文学者を志している。小説を読むことを好み、特に有島武郎や谷崎潤一郎の小説が好きらしい。</p>
    `
    },
    suzuki: {
        title: "鈴木晴彦について",
        marquee: "★ CHARACTER FILE / KUJO ★",
        content: `
        <div class="archive-detail">
         <p>鈴木 晴彦（すずき はるひこ）</p>

<p>生年月日： 5月2日<br>
出身： 埼玉県川口市。後に東京都羽村市へ引っ越す。<br>
学歴： 公立小学校→公立中学校→公立高校→早稲田大学<br>
視力： 0.05<br>
職業： 大学生、ピザ屋アルバイト<br>
実家： バイク屋<br>
将来の夢： ゲーム会社への就職</p>

<p>昔から要領が良く、努力すればなんでもできるタイプだった。運動は並々だが、走るのが早い。小学生の頃、おにごっこで無双して、「瞬足の鈴木」という異名を付けられる。小説や絵を描くことが得意。</p>

<p>実家がバイク屋。ピザ屋でバイトをしている。<br>
昔からバイクが好きで、16歳の頃に免許を取得。世の中のほぼ全てのアニメを知り尽くしているため好きなアニメが決められないらしい。</p>

<p>オタクで陽キャとは程遠い立ち位置だが、コミニュケーション能力が高く、誰にでも話しかけることができて、皆から愛されるタイプ。鈴木のおかげで九条の評価が上がった。</p>

<p>一般試験で早稲田大学に合格。大学生になってからは一人暮らし。<br>
好きな科目は日本史。将来の夢はゲーム会社への就職すること。<br>
九条とはよく連絡を取っており、たまに家に九条を呼び出して遊んでいる。やはり彼女はいない。</p>
    `
    },

    miyu: {
        title: "滝沢美夢について",
        marquee: "★ CHARACTER FILE / KUJO ★",
        content: `
        <div class="archive-detail">
            
            <p>
滝沢美夢


<p>4月14日産まれ。O型。一人っ子。<br>
九条の母方の妹の娘。母親の名前は滝沢菜摘。</p>

<p>両親共に仲が良く、九条和也の母親が存命中はよくみゆちゃんの家族全員で深森神社に訪れていた。親戚の集まりの中で九条がみゆの面倒を見ていたら九条に懐いてしまった。</p>

<p>九条くんのことを昔本当のお兄ちゃんだと思っていた。(七五三も一緒に行った)</p>

<p>九条母の死後は特別な時以外はみゆちゃんしか深森神社に訪れていない。</p>

<p>高校生の頃アイドル部に所属し、親友ができる。<br>
高校2年生の頃に文化祭で告白されて彼氏ができる。その彼氏とは6年後に結婚する。<br>
高校卒業後、美容専門学校に進学したがスカウトされて地下アイドルに。多忙により専門は退学した。鈴木がバズらせる協力をしてから一気に有名になった。<br>
鈴木とは九条が高校2年生の頃から知り合い、鈴木にずっと懐いている。鈴木のことは大好きだが恋愛としてはNGらしい。</p>

<p>現パロでは朔一が初恋。ずっと朔一にベッタリくっついていたが、小学5年生になった頃から朔一を理解し始めて恋心が急激に冷める。顔は今でも好きらしい。その後鈴木にベッタリくっつくようになる。</p>

<p>実は通常の世界線でも朔一のことは少しだけ見えていた。完全に見える訳ではなくボンヤリ見える程度で、別に怖くはなかったらしい。</p>

<p>結婚後はネイルサロンで働いている。</p>
    `
    },

    kasumi: {
        title: "神谷香澄について",
        marquee: "★ CHARACTER FILE / KUJO ★",
        content: `
       <p>神谷香澄<br>
6月2日生まれ。A型。</p>

<p>生年月日： 1899年（明治32年）6月2日</p>

<p>出身： 東京府東京市神田区。<br>
呉服屋を営む家の長女として生まれる。<br>
学業： 尋常小学校→高等女学校。<br>
19歳の頃に両親を亡くす。不安でいっぱいになり毎日泣いていたが朔一が支えてくれたので呉服屋を経営することができた。学生時代は成績優秀で、近所の子供を厳しく注意することがあるので、近所の男の子からはちょっかいを出して逃げる遊びに付き合わされたりした。女の子からは尊敬されていた。</p>

<p>26歳の頃、関東大震災によって朔一を失う。京都の従姉妹の家に遊びに行ってたので震災の被害には遭わなかったが、朔一を失ったショックで1年間休業していた。家族を全員亡くして毎日泣いていたが、ずっとカスミを好きだった幼なじみが寄り添い、結婚した。子供は2人いる。(2人とも男の子)</p>

<p>好きなこと：掃除したり整理整頓したりすること。<br>
好きな食べ物：ライスカレー、オムライス<br>
好きなタイプ：朔一と真逆のタイプ人。堅実な人。</p>
    `
    },
    parents: {
        title: "それぞれの家庭環境について",
        marquee: "★ CHARACTER FILE / KUJO ★",
        content: `  <p>九条くんの父親と母親について</p>

<p>大学時代に出会った。出身大学は京都大学。</p>

<p>結婚当初は仲が良かったが、和也が生まれてから少しずつ険悪な関係になっていった。お互いに冷静な性格ではあるものの、プライドが高く頑固なため、意見がぶつかることも多かった。</p>

<p>母親が亡くなってすぐ、父親は会社の女性と交際を始め、その後すぐに再婚した。相手の女性とは母親の入院中に親しくなったらしい。九条はこのことを今でも許しておらず、強い怒りを抱いている。もともと浮気を絶対に許さない性格ということもあり、父親への不信感はかなり大きい。</p>

<p>九条は特別マザコンというわけではない。むしろ、母親に怒られることを怖がっていたため、母親の前では色々と気を遣っていたらしい。部屋の片付けなどもその一つ。</p>

<p>母親が亡くなる前までは、父親のことも特別嫌ってはいなかった。しかし、再婚をきっかけに不信感を抱くようになる。さらに、離婚後の父親自身も孤独になり、精神的な余裕を失っていったことで、九条への当たりも次第に強くなっていった。この頃から父親は賃貸物件を借り始めている。</p>

<p>母親は九条の祖父とも仲が良かった。</p>

<h2>みゆちゃんの両親について</h2>

<p>両親ともに美男美女で、明るく社交的な性格。家族仲はとても良い。みゆちゃんはどちらかというと父親似。</p>

<p>九条の母親の妹がみゆちゃんの母親にあたる。そのため、九条とも親戚関係にある。九条のことも気にかけており、誕生日プレゼントは毎年欠かさず贈っていた。</p>

<p>みゆちゃんは一人娘ということもあり、比較的自由に育てられた。そのため少しわがままなところもあるが、叱るべきときにはきちんと叱って育てていたため、根は素直でいい子に育った。</p>

<h2>神谷朔一の両親について</h2>

<p>両親ともに明るく、夫婦仲の良い人たちだった。家族全員の仲も良く、家庭内はいつも賑やかだった。</p>

<p>二人とも能天気で、何事もあまり深く考えずヘラヘラしているような性格だったため、カスミは呆れることも多かった。しかし、そんなところも含めて二人のことが大好きだった。</p>

<p>朔一とよく似ており、商売上手で人脈も広かった。九条の先祖と繋がりがあったのも、昔からよく神社にお参りに行き、交流を続けていたことが理由らしい。</p>

<h2>鈴木の両親について</h2>

<p>両親ともに、いい意味で個性的な人物。</p>

<p>父親はバイクが大好きで、少しオタク気質なところがある。ただし、アニメには詳しくなく、野球とバイクのことしか分からない。</p>

<p>母親は純烈のオタク。もともとは二次元のキャラクターを気持ち悪いと毛嫌いしていたが、鈴木の影響で作品を見ることになり、いつの間にか自分もハマってしまった。現在は乙女ゲームが好きらしい。最近の趣味は温泉巡り。</p>

<p>妹はとにかく鈴木のことが大好き。</p>`
},
    modern: {
        title: "神谷香澄について",
        marquee: "★ CHARACTER FILE / KUJO ★",
        content: `<p>現パロについて</p>

<p>九条くんと鈴木は幼なじみで、親友同士。小さい頃から二人でヒーローごっこをして遊んでいた。九条くんが原作のライトノベルなども制作していたらしい。昔から仲が良い。(かわいい）</p>

<p>朔一とカスミは近所に住んでいた。呉服屋ではなく、普通の家庭で暮らしており、両親も健在。</p>

<p>みゆちゃんは通常設定と同じ。九条くんの従姉妹で、よく神社に遊びに来ている。真の目的は朔一に会うこと。お嫁さんになりたいらしい。</p>

<h2>RPGパロについて</h2>

<p>九条くん、朔一、カスミは同じ村に住んでいた。</p>

<p>鈴木は別の街に住んでいたが、森の中で体力が尽きていた九条くんを発見する。昼間から一人でキャンプをしていた九条くんに勝手に合流し、そのまま友達になった。</p>

<p>みゆちゃんは、九条くんが実家に帰省している際、自分も冒険に出たいと言い出し、勝手についてきた。</p>

<p>朔一はお金を稼ぐため、商人としてさまざまな町を巡っている。魔王討伐には特に興味がなく、あくまで商売が目的。</p>

<p>カスミは村に残り、平和に暮らしている。</p>
    `}
};




const fortunes = [
    {
        name: "大吉",
        image: "images/4.jpg",
        message: "幸せになれる(^｡^)"
    },
    {
        name: "中吉",
        image: "images/5.jpg",
        message: "楽しい一日かも"
    },
    {
        name: "小吉",
        image: "images/tane.jpg",
        message: "いいことが起きますように。"
    },
    {
        name: "吉",
        image: "images/1.jpg",
        message: "平和な一日を過ごせますように"
    },
    {
        name: "凶",
        image: "images/3.jpg",
        message: "……クカw"
    }
];


function playFortune() {
    const result = fortunes[Math.floor(Math.random() * fortunes.length)];
    const area = document.getElementById("fortuneResult");

    if (!area) return;

    area.innerHTML = `
        <div class="omikuji-result">
            <h3>${result.name}</h3>
            <img src="${result.image}" alt="${result.name}"
                 onerror="this.style.display='none'">
            <p>${result.message}</p>
        </div>
    `;
}




document.addEventListener("DOMContentLoaded", () => {
    createHeader();

    if (document.body.dataset.page === "subpage") {
        const params = new URLSearchParams(location.search);
        const pageName = params.get("page") || "ankoku";
        const page = pageData[pageName] || pageData.ankoku;
        

        document.title = page.title + " | CHARACTER DATABASE";

        document.getElementById("pageTitle").textContent = page.title;

        if (pageName === "gallery") {
            document.getElementById("pageTitle").classList.add("blink");
        }
        document.getElementById("pageMarquee").textContent = page.marquee;
        document.getElementById("pageContent").innerHTML = page.content;

        if (page.ghost) {
            document.getElementById("pagePanel").classList.add("ghost-page");
        }
    }
});
