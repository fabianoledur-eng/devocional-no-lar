/* biblioteca.js - dados da biblioteca de louvor: hinos em dominio publico, catalogo e categorias. */
/* Hinos: textos anteriores a 1929 (dominio publico). Catalogo: apenas titulo/artista; a cifra e colada pelo usuario. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.DL = Object.assign(root.DL || {}, api);
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SAMPLE_SONG = `{Verso}
[G]Tu és o pas[D]tor da minha [Em]casa
[C]guias meus [G]passos em [D]paz
[G]Mesmo no [D]vale mais escu[Em]ro
[C]tua [D]mão me sus[G]tém

{Refrão}
[C]Nada me [D]falta, [G]nada me [Em]falta
[C]teu amor me [D]basta, Se[G]nhor
[C]À tua [D]mesa nos [Bm]sen[Em]tamos
[Am]eu e toda a [D]minha famí[G]lia`;

  const H = (id, titulo, artista, cat, tom, fonte, cp) => ({ id, titulo, artista, cat, tom, tomOrig: tom, fonte, pd: true, cp: cp.trim() });
  const HINOS = [
    H(
      "h-amazing",
      "Amazing Grace",
      "John Newton",
      "Hinos",
      "G",
      "1779 · domínio público",
      `
{Verso 1}
A[G]mazing [G7]grace! How [C]sweet the [G]sound
that saved a wretch like [D]me!
I [G]once was [G7]lost, but [C]now am [G]found,
was [Em]blind, but [D]now I [G]see.

{Verso 2}
'Twas [G]grace that [G7]taught my [C]heart to [G]fear,
and grace my fears re[D]lieved;
how [G]precious [G7]did that [C]grace ap[G]pear
the [Em]hour I [D]first be[G]lieved!

{Verso 3}
Through [G]many [G7]dangers, [C]toils, and [G]snares,
I have already [D]come;
'tis [G]grace hath [G7]brought me [C]safe thus [G]far,
and [Em]grace will [D]lead me [G]home.

{Verso 4}
The [G]Lord has [G7]promised [C]good to [G]me,
His word my hope se[D]cures;
He [G]will my [G7]shield and [C]portion [G]be
as [Em]long as [D]life en[G]dures.

{Verso 5}
When [G]we've been [G7]there ten [C]thousand [G]years,
bright shining as the [D]sun,
we've [G]no less [G7]days to [C]sing God's [G]praise
than [Em]when we'd [D]first be[G]gun.`
    ),
    H(
      "h-holy",
      "Holy, Holy, Holy",
      "Reginald Heber",
      "Adoração",
      "D",
      "1826 · domínio público",
      `
{Verso 1}
[D]Holy, holy, [Bm]holy! [G]Lord God Al[D]mighty!
[D]Early in the [A]morning our [E]song shall rise to [A]Thee;
[D]Holy, holy, [Bm]holy, [G]merciful and [D]mighty!
[G]God in three [D]Persons, [G]bless[A]ed Trin[D]ity!

{Verso 2}
[D]Holy, holy, [Bm]holy! [G]All the saints a[D]dore Thee,
[D]casting down their [A]golden crowns a[E]round the glassy [A]sea;
[D]cherubim and [Bm]seraphim [G]falling down be[D]fore Thee,
[G]who wast, and [D]art, and [G]ever[A]more shalt [D]be.

{Verso 3}
[D]Holy, holy, [Bm]holy! [G]Though the darkness [D]hide Thee,
[D]though the eye of [A]sinful man Thy [E]glory may not [A]see,
[D]only Thou art [Bm]holy; [G]there is none be[D]side Thee,
[G]perfect in [D]power, in [G]love, and [A]puri[D]ty.

{Verso 4}
[D]Holy, holy, [Bm]holy! [G]Lord God Al[D]mighty!
[D]All Thy works shall [A]praise Thy name, in [E]earth and sky and [A]sea;
[D]Holy, holy, [Bm]holy, [G]merciful and [D]mighty!
[G]God in three [D]Persons, [G]bless[A]ed Trin[D]ity!`
    ),
    H(
      "h-assurance",
      "Blessed Assurance",
      "Fanny Crosby",
      "Celebração",
      "D",
      "1873 · domínio público",
      `
{Verso 1}
[D]Blessed as[G]surance, [D]Jesus is mine!
O what a [E]foretaste of [A]glory divine!
[D]Heir of sal[G]vation, [D]purchase of God,
[G]born of His [D]Spirit, [A]washed in His [D]blood.

{Refrão}
[D]This is my story, [G]this is my [D]song,
praising my Savior [A]all the day long;
[D]this is my story, [G]this is my [D]song,
[G]praising my [D]Savior [A]all the day [D]long.

{Verso 2}
[D]Perfect sub[G]mission, [D]perfect delight,
visions of [E]rapture now [A]burst on my sight;
[D]angels de[G]scending [D]bring from above
[G]echoes of [D]mercy, [A]whispers of [D]love.

{Refrão}
[D]This is my story, [G]this is my [D]song,
praising my Savior [A]all the day long;
[D]this is my story, [G]this is my [D]song,
[G]praising my [D]Savior [A]all the day [D]long.

{Verso 3}
[D]Perfect sub[G]mission, [D]all is at rest;
I in my [E]Savior am [A]happy and blest,
[D]watching and [G]waiting, [D]looking above,
[G]filled with His [D]goodness, [A]lost in His [D]love.

{Refrão}
[D]This is my story, [G]this is my [D]song,
praising my Savior [A]all the day long;
[D]this is my story, [G]this is my [D]song,
[G]praising my [D]Savior [A]all the day [D]long.`
    ),
    H(
      "h-wellsoul",
      "It Is Well with My Soul",
      "Horatio G. Spafford",
      "Oração e confiança",
      "C",
      "1873 · domínio público",
      `
{Verso 1}
When [C]peace like a [F]river at[C]tendeth my way,
when [Am]sorrows like [D7]sea billows [G]roll;
what[C]ever my [F]lot, Thou hast [C]taught me to say,
"It is [F]well, it is [G7]well with my [C]soul."

{Refrão}
It is [C]well (it is well) with my [G]soul (with my soul),
it is [F]well, it is [G7]well with my [C]soul.

{Verso 2}
Though [C]Satan should [F]buffet, though [C]trials should come,
let [Am]this blest as[D7]surance con[G]trol,
that [C]Christ has re[F]garded my [C]helpless estate,
and hath [F]shed His own [G7]blood for my [C]soul.

{Refrão}
It is [C]well (it is well) with my [G]soul (with my soul),
it is [F]well, it is [G7]well with my [C]soul.

{Verso 3}
My [C]sin, oh, the [F]bliss of this [C]glorious thought!
My [Am]sin, not in [D7]part but the [G]whole,
is [C]nailed to the [F]cross, and I [C]bear it no more,
praise the [F]Lord, praise the [G7]Lord, O my [C]soul!

{Refrão}
It is [C]well (it is well) with my [G]soul (with my soul),
it is [F]well, it is [G7]well with my [C]soul.

{Verso 4}
And, [C]Lord, haste the [F]day when my [C]faith shall be sight,
the [Am]clouds be rolled [D7]back as a [G]scroll;
the [C]trump shall re[F]sound, and the [C]Lord shall descend,
even [F]so, it is [G7]well with my [C]soul.

{Refrão}
It is [C]well (it is well) with my [G]soul (with my soul),
it is [F]well, it is [G7]well with my [C]soul.`
    ),
    H(
      "h-friend",
      "What a Friend We Have in Jesus",
      "Joseph M. Scriven",
      "Oração e confiança",
      "F",
      "1855 · domínio público",
      `
{Verso 1}
[F]What a friend we [Bb]have in [F]Jesus,
all our sins and [C]griefs to [F]bear!
What a privilege to [Bb]carry
[F]everything to [C]God in [F]prayer!
[C]O what peace we [F]often forfeit,
[C]O what needless [F]pain we [C]bear,
[F]all because we [Bb]do not [F]carry
everything to [C]God in [F]prayer!

{Verso 2}
[F]Have we trials [Bb]and temp[F]tations?
Is there trouble [C]any[F]where?
We should never be dis[Bb]couraged;
[F]take it to the [C]Lord in [F]prayer.
[C]Can we find a [F]friend so faithful
[C]who will all our [F]sorrows [C]share?
[F]Jesus knows our [Bb]every [F]weakness;
take it to the [C]Lord in [F]prayer.

{Verso 3}
[F]Are we weak and [Bb]heavy-[F]laden,
cumbered with a [C]load of [F]care?
Precious Savior, still our [Bb]refuge;
[F]take it to the [C]Lord in [F]prayer.
[C]Do thy friends de[F]spise, forsake thee?
[C]Take it to the [F]Lord in [C]prayer!
[F]In His arms He'll [Bb]take and [F]shield thee;
thou wilt find a [C]solace [F]there.`
    ),
    H(
      "h-glory",
      "To God Be the Glory",
      "Fanny Crosby",
      "Celebração",
      "G",
      "1875 · domínio público",
      `
{Verso 1}
To [G]God be the glory, great [C]things He hath [G]done;
so loved He the world that He [A7]gave us His [D]Son,
who [G]yielded His life an a[C]tonement for [G]sin,
and [C]opened the [G]life gate that [D7]all may go [G]in.

{Refrão}
[G]Praise the Lord, praise the Lord, let the [D]earth hear His [G]voice!
Praise the Lord, praise the Lord, let the [A7]people re[D]joice!
O [G]come to the Father through [C]Jesus the [G]Son,
and [C]give Him the [G]glory, great [D7]things He hath [G]done.

{Verso 2}
O [G]perfect redemption, the [C]purchase of [G]blood,
to every believer the [A7]promise of [D]God;
the [G]vilest offender who [C]truly be[G]lieves,
that [C]moment from [G]Jesus a [D7]pardon re[G]ceives.

{Refrão}
[G]Praise the Lord, praise the Lord, let the [D]earth hear His [G]voice!
Praise the Lord, praise the Lord, let the [A7]people re[D]joice!
O [G]come to the Father through [C]Jesus the [G]Son,
and [C]give Him the [G]glory, great [D7]things He hath [G]done.

{Verso 3}
Great [G]things He hath taught us, great [C]things He hath [G]done,
and great our rejoicing through [A7]Jesus the [D]Son;
but [G]purer, and higher, and [C]greater will [G]be
our [C]wonder, our [G]transport, when [D7]Jesus we [G]see.

{Refrão}
[G]Praise the Lord, praise the Lord, let the [D]earth hear His [G]voice!
Praise the Lord, praise the Lord, let the [A7]people re[D]joice!
O [G]come to the Father through [C]Jesus the [G]Son,
and [C]give Him the [G]glory, great [D7]things He hath [G]done.`
    ),
    H(
      "h-fortress",
      "A Mighty Fortress Is Our God",
      "Martinho Lutero (trad. F. H. Hedge)",
      "Hinos",
      "C",
      "1529 / 1853 · domínio público",
      `
{Verso 1}
A [C]mighty [G]fortress [C]is our [F]God,
a [C]bulwark [G]never [C]failing;
our [C]helper [G]He, a[C]mid the [F]flood
of [C]mortal [G]ills pre[C]vailing.
For [Am]still our [Em]ancient [F]foe
doth [C]seek to [G]work us [C]woe;
his [F]craft and [C]power are [Am]great,
and, [F]armed with [C]cruel [G]hate,
on [C]earth is [F]not his [G]e[C]qual.

{Verso 2}
Did [C]we in [G]our own [C]strength con[F]fide,
our [C]striving [G]would be [C]losing,
were [C]not the [G]right Man [C]on our [F]side,
the [C]Man of [G]God's own [C]choosing.
Dost [Am]ask who [Em]that may [F]be?
Christ [C]Jesus, [G]it is [C]He;
Lord [F]Saba[C]oth, His [Am]name,
from [F]age to [C]age the [G]same,
and [C]He must [F]win the [G]bat[C]tle.

{Verso 3}
And [C]though this [G]world, with [C]devils [F]filled,
should [C]threaten [G]to un[C]do us,
we [C]will not [G]fear, for [C]God hath [F]willed
His [C]truth to [G]triumph [C]through us.
The [Am]prince of [Em]darkness [F]grim,
we [C]tremble [G]not for [C]him;
his [F]rage we [C]can en[Am]dure,
for [F]lo, his [C]doom is [G]sure;
one [C]little [F]word shall [G]fell [C]him.

{Verso 4}
That [C]word a[G]bove all [C]earthly [F]powers,
no [C]thanks to [G]them, a[C]bideth;
the [C]Spirit [G]and the [C]gifts are [F]ours
through [C]Him who [G]with us [C]sideth.
Let [Am]goods and [Em]kindred [F]go,
this [C]mortal [G]life al[C]so;
the [F]body [C]they may [Am]kill;
God's [F]truth a[C]bideth [G]still;
His [C]kingdom [F]is for[G]ev[C]er.`
    ),
    H(
      "h-nearer",
      "Nearer, My God, to Thee",
      "Sarah F. Adams",
      "Oração e confiança",
      "G",
      "1841 · domínio público",
      `
{Verso 1}
[G]Nearer, my God, to [C]Thee, [G]nearer to [D]Thee!
[G]E'en though it be a [C]cross [G]that [D]raiseth [G]me,
still all my song shall [D]be, [G]nearer, my God, to [D]Thee,
[G]nearer, my God, to [C]Thee, [G]nearer [D]to [G]Thee!

{Verso 2}
[G]Though like the wanderer, [C]the [G]sun gone [D]down,
[G]darkness be over [C]me, [G]my [D]rest a [G]stone,
yet in my dreams I'd [D]be [G]nearer, my God, to [D]Thee,
[G]nearer, my God, to [C]Thee, [G]nearer [D]to [G]Thee!

{Verso 3}
[G]There let the way ap[C]pear, [G]steps unto [D]heaven;
[G]all that Thou sendest [C]me, [G]in [D]mercy [G]given;
angels to beckon [D]me [G]nearer, my God, to [D]Thee,
[G]nearer, my God, to [C]Thee, [G]nearer [D]to [G]Thee!`
    ),
    H(
      "h-rock",
      "Rock of Ages",
      "Augustus M. Toplady",
      "Santa Ceia",
      "G",
      "1763 · domínio público",
      `
{Verso 1}
[G]Rock of Ages, [D]cleft for [G]me,
let me [C]hide my[G]self in [D]Thee;
[G]let the water [D]and the [G]blood,
from Thy wounded [D]side which [G]flowed,
[G]be of sin the [C]double [G]cure;
[C]save from [G]wrath and [D]make me [G]pure.

{Verso 2}
[G]Not the labors [D]of my [G]hands
can ful[C]fill Thy [G]law's de[D]mands;
[G]could my zeal no [D]respite [G]know,
could my tears for[D]ever [G]flow,
[G]all for sin could [C]not a[G]tone;
[C]Thou must [G]save, and [D]Thou a[G]lone.

{Verso 3}
[G]Nothing in my [D]hand I [G]bring,
simply [C]to the [G]cross I [D]cling;
[G]naked, come to [D]Thee for [G]dress;
helpless, look to [D]Thee for [G]grace;
[G]foul, I to the [C]fountain [G]fly;
[C]wash me, [G]Savior, [D]or I [G]die.

{Verso 4}
[G]While I draw this [D]fleeting [G]breath,
when mine [C]eyes shall [G]close in [D]death,
[G]when I soar to [D]worlds un[G]known,
see Thee on Thy [D]judgment [G]throne,
[G]Rock of Ages, [C]cleft for [G]me,
[C]let me [G]hide my[D]self in [G]Thee.`
    ),
    H(
      "h-survey",
      "When I Survey the Wondrous Cross",
      "Isaac Watts",
      "Santa Ceia",
      "D",
      "1707 · domínio público",
      `
{Verso 1}
When [D]I sur[G]vey the [D]wondrous [A]cross
on [D]which the [G]Prince of [A]glory [D]died,
my [D]richest [G]gain I [D]count but [Bm]loss,
and [G]pour con[D]tempt on [A]all my [D]pride.

{Verso 2}
For[D]bid it, [G]Lord, that [D]I should [A]boast,
save [D]in the [G]death of [A]Christ my [D]God!
All [D]the vain [G]things that [D]charm me [Bm]most,
I [G]sacri[D]fice them [A]to His [D]blood.

{Verso 3}
See, [D]from His [G]head, His [D]hands, His [A]feet,
sor[D]row and [G]love flow [A]mingled [D]down!
Did [D]e'er such [G]love and [D]sorrow [Bm]meet,
or [G]thorns com[D]pose so [A]rich a [D]crown?

{Verso 4}
Were [D]the whole [G]realm of [D]nature [A]mine,
that [D]were a [G]present [A]far too [D]small;
love [D]so a[G]mazing, [D]so di[Bm]vine,
de[G]mands my [D]soul, my [A]life, my [D]all.`
    ),
    H(
      "h-blood",
      "Nothing but the Blood",
      "Robert Lowry",
      "Santa Ceia",
      "G",
      "1876 · domínio público",
      `
{Verso 1}
[G]What can wash a[C]way my [G]sin?
Nothing but the [D]blood of [G]Jesus;
[G]what can make me [C]whole a[G]gain?
Nothing but the [D]blood of [G]Jesus.

{Refrão}
[G]Oh! precious [C]is the [G]flow
that makes me white as [D]snow;
no [G]other [C]fount I [G]know,
nothing but the [D]blood of [G]Jesus.

{Verso 2}
[G]For my pardon [C]this I [G]see,
nothing but the [D]blood of [G]Jesus;
[G]for my cleansing [C]this my [G]plea,
nothing but the [D]blood of [G]Jesus.

{Refrão}
[G]Oh! precious [C]is the [G]flow
that makes me white as [D]snow;
no [G]other [C]fount I [G]know,
nothing but the [D]blood of [G]Jesus.

{Verso 3}
[G]Nothing can for [C]sin a[G]tone,
nothing but the [D]blood of [G]Jesus;
[G]naught of good that [C]I have [G]done,
nothing but the [D]blood of [G]Jesus.

{Verso 4}
[G]This is all my [C]hope and [G]peace,
nothing but the [D]blood of [G]Jesus;
[G]this is all my [C]righteous[G]ness,
nothing but the [D]blood of [G]Jesus.

{Refrão}
[G]Oh! precious [C]is the [G]flow
that makes me white as [D]snow;
no [G]other [C]fount I [G]know,
nothing but the [D]blood of [G]Jesus.`
    ),
    H(
      "h-doxology",
      "Doxology (Praise God, from Whom All Blessings Flow)",
      "Thomas Ken",
      "Adoração",
      "G",
      "1674 · domínio público",
      `
{Doxologia}
[G]Praise God, from [Em]whom all [D]blessings [G]flow;
[G]praise Him, all [Am]creatures [D]here be[G]low;
[G]praise Him a[C]bove, ye [D]heavenly [Em]host;
[C]praise Father, [G]Son, and [D]Holy [G]Ghost. A[C]men.[G]`
    ),
    H(
      "h-jesusloves",
      "Jesus Loves Me",
      "Anna B. Warner",
      "Infantil",
      "C",
      "1860 · domínio público",
      `
{Verso 1}
[C]Jesus loves me! [F]This I [C]know,
for the Bible [G]tells me [C]so;
little ones to [F]Him be[C]long;
they are weak, but [G]He is [C]strong.

{Refrão}
[C]Yes, Jesus [F]loves me! [C]Yes, Jesus [G]loves me!
[C]Yes, Jesus [F]loves me! The [C]Bible [G]tells me [C]so.

{Verso 2}
[C]Jesus loves me! [F]He who [C]died
heaven's gate to [G]open [C]wide;
He will wash a[F]way my [C]sin,
let His little [G]child come [C]in.

{Refrão}
[C]Yes, Jesus [F]loves me! [C]Yes, Jesus [G]loves me!
[C]Yes, Jesus [F]loves me! The [C]Bible [G]tells me [C]so.`
    ),
    H(
      "h-silent",
      "Silent Night",
      "Joseph Mohr (trad. J. F. Young)",
      "Natal",
      "G",
      "1818 / 1859 · domínio público",
      `
{Verso 1}
[G]Silent night, holy night,
[D]all is calm, [G]all is bright
[C]round yon virgin [G]mother and child.
[C]Holy infant so [G]tender and mild,
[D]sleep in heavenly [G]peace,
[G]sleep in [D]heavenly [G]peace.

{Verso 2}
[G]Silent night, holy night,
[D]shepherds quake [G]at the sight;
[C]glories stream from [G]heaven afar,
[C]heavenly hosts sing [G]Alleluia!
[D]Christ the Savior is [G]born,
[G]Christ the [D]Savior is [G]born!

{Verso 3}
[G]Silent night, holy night,
[D]Son of God, [G]love's pure light;
[C]radiant beams from [G]Thy holy face
[C]with the dawn of re[G]deeming grace,
[D]Jesus, Lord, at Thy [G]birth,
[G]Jesus, [D]Lord, at Thy [G]birth.`
    ),
    H(
      "h-joy",
      "Joy to the World",
      "Isaac Watts",
      "Natal",
      "D",
      "1719 · domínio público",
      `
{Verso 1}
[D]Joy to the [G]world! the [A]Lord is [D]come;
let earth receive her [A]King;
[D]let every [G]heart pre[D]pare Him [A]room,
and heaven and nature [D]sing,
and heaven and nature sing,
and [G]heaven, and [D]heaven, [A]and nature [D]sing.

{Verso 2}
[D]Joy to the [G]earth! the [A]Savior [D]reigns;
let men their songs em[A]ploy;
[D]while fields and [G]floods, rocks, [D]hills, and [A]plains
repeat the sounding [D]joy,
repeat the sounding joy,
re[G]peat, re[D]peat, [A]the sounding [D]joy.

{Verso 3}
[D]He rules the [G]world with [A]truth and [D]grace,
and makes the nations [A]prove
[D]the glories [G]of His [D]righteous[A]ness,
and wonders of His [D]love,
and wonders of His love,
and [G]wonders, [D]wonders, [A]of His [D]love.`
    ),
    H(
      "h-risen",
      "Christ the Lord Is Risen Today",
      "Charles Wesley",
      "Páscoa",
      "C",
      "1739 · domínio público",
      `
{Verso 1}
[C]Christ the Lord is [F]risen to[C]day, [F]Al[C]le[G]lu[C]ia!
[C]Earth and heaven in [F]chorus [C]say, [F]Al[C]le[G]lu[C]ia!
[C]Raise your joys and [G]triumphs [C]high, [F]Al[C]le[G]lu[C]ia!
[C]Sing, ye heavens, and [F]earth, re[C]ply, [F]Al[C]le[G]lu[C]ia!

{Verso 2}
[C]Love's redeeming [F]work is [C]done, [F]Al[C]le[G]lu[C]ia!
[C]Fought the fight, the [F]battle [C]won, [F]Al[C]le[G]lu[C]ia!
[C]Lo! the sun's e[G]clipse is [C]over, [F]Al[C]le[G]lu[C]ia!
[C]Lo! He sets in [F]blood no [C]more, [F]Al[C]le[G]lu[C]ia!

{Verso 3}
[C]Vain the stone, the [F]watch, the [C]seal, [F]Al[C]le[G]lu[C]ia!
[C]Christ hath burst the [F]gates of [C]hell, [F]Al[C]le[G]lu[C]ia!
[C]Death in vain for[G]bids His [C]rise, [F]Al[C]le[G]lu[C]ia!
[C]Christ hath opened [F]para[C]dise, [F]Al[C]le[G]lu[C]ia!

{Verso 4}
[C]Lives again our [F]glorious [C]King, [F]Al[C]le[G]lu[C]ia!
[C]Where, O death, is [F]now thy [C]sting? [F]Al[C]le[G]lu[C]ia!
[C]Once He died our [G]souls to [C]save, [F]Al[C]le[G]lu[C]ia!
[C]Where's thy victory, [F]boasting [C]grave? [F]Al[C]le[G]lu[C]ia!`
    ),
    H(
      "h-fount",
      "Come, Thou Fount of Every Blessing",
      "Robert Robinson",
      "Adoração",
      "D",
      "1758 · domínio público",
      `
{Verso 1}
[D]Come, Thou Fount of [G]every [D]blessing,
tune my heart to [A]sing Thy [D]grace;
streams of mercy, [G]never [D]ceasing,
call for songs of [A]loudest [D]praise.
[D]Teach me some me[A]lodious [D]sonnet,
sung by flaming [A]tongues a[D]bove;
[D]praise the mount! I'm [G]fixed up[D]on it,
mount of Thy re[A]deeming [D]love.

{Verso 2}
[D]Here I raise my [G]Eben[D]ezer;
hither by Thy [A]help I'm [D]come;
and I hope, by [G]Thy good [D]pleasure,
safely to ar[A]rive at [D]home.
[D]Jesus sought me [A]when a [D]stranger,
wandering from the [A]fold of [D]God;
[D]He, to rescue [G]me from [D]danger,
interposed His [A]precious [D]blood.

{Verso 3}
[D]O to grace how [G]great a [D]debtor
daily I'm con[A]strained to [D]be!
Let Thy goodness, [G]like a [D]fetter,
bind my wandering [A]heart to [D]Thee.
[D]Prone to wander, [A]Lord, I [D]feel it,
prone to leave the [A]God I [D]love;
[D]here's my heart, O [G]take and [D]seal it,
seal it for Thy [A]courts a[D]bove.`
    ),
    H(
      "h-surrender",
      "I Surrender All",
      "Judson W. Van DeVenter",
      "Consagração",
      "D",
      "1896 · domínio público",
      `
{Verso 1}
[D]All to Jesus [G]I sur[D]render,
all to Him I [E7]freely [A]give;
[D]I will ever [G]love and [D]trust Him,
in His presence [A7]daily [D]live.

{Refrão}
I sur[D]render [G]all, I sur[D]render all;
[D]all to Thee, my [G]blessed [D]Savior,
I sur[D]render [A7]all.[D]

{Verso 2}
[D]All to Jesus [G]I sur[D]render,
humbly at His [E7]feet I [A]bow,
[D]worldly pleasures [G]all for[D]saken;
take me, Jesus, [A7]take me [D]now.

{Refrão}
I sur[D]render [G]all, I sur[D]render all;
[D]all to Thee, my [G]blessed [D]Savior,
I sur[D]render [A7]all.[D]

{Verso 3}
[D]All to Jesus [G]I sur[D]render,
make me, Savior, [E7]wholly [A]Thine;
[D]let me feel the [G]Holy [D]Spirit,
truly know that [A7]Thou art [D]mine.

{Verso 4}
[D]All to Jesus [G]I sur[D]render,
Lord, I give my[E7]self to [A]Thee;
[D]fill me with Thy [G]love and [D]power,
let Thy blessing [A7]fall on [D]me.

{Refrão}
I sur[D]render [G]all, I sur[D]render all;
[D]all to Thee, my [G]blessed [D]Savior,
I sur[D]render [A7]all.[D]`
    ),
    H(
      "h-trust",
      "Trust and Obey",
      "John H. Sammis",
      "Consagração",
      "D",
      "1887 · domínio público",
      `
{Verso 1}
When we [D]walk with the Lord
in the [G]light of His [D]Word,
what a glory He sheds on our [A]way!
While we [D]do His good will,
He a[G]bides with us [D]still,
and with [G]all who will [A7]trust and o[D]bey.

{Refrão}
[D]Trust and o[A]bey, for there's [D]no other way
to be [G]happy in [D]Jesus, but to [A7]trust and o[D]bey.

{Verso 2}
Not a [D]burden we bear,
not a [G]sorrow we [D]share,
but our toil He doth richly re[A]pay;
not a [D]grief or a loss,
not a [G]frown or a [D]cross,
but is [G]blest if we [A7]trust and o[D]bey.

{Refrão}
[D]Trust and o[A]bey, for there's [D]no other way
to be [G]happy in [D]Jesus, but to [A7]trust and o[D]bey.

{Verso 3}
But we [D]never can prove
the de[G]lights of His [D]love
until all on the altar we [A]lay;
for the [D]favor He shows,
for the [G]joy He be[D]stows,
are for [G]them who will [A7]trust and o[D]bey.

{Refrão}
[D]Trust and o[A]bey, for there's [D]no other way
to be [G]happy in [D]Jesus, but to [A7]trust and o[D]bey.`
    ),
    H(
      "h-blessings",
      "Count Your Blessings",
      "Johnson Oatman Jr.",
      "Celebração",
      "D",
      "1897 · domínio público",
      `
{Verso 1}
When up[D]on life's billows you are [G]tempest-[D]tossed,
when you are dis[A]couraged, thinking [E7]all is [A]lost,
[D]count your many blessings, [G]name them one by [D]one,
and it will sur[A]prise you what the [A7]Lord hath [D]done.

{Refrão}
[D]Count your blessings, [G]name them one by [D]one;
count your blessings, [E7]see what God hath [A]done!
[D]Count your blessings, [G]name them one by [D]one,
and it will sur[A]prise you what the [A7]Lord hath [D]done.

{Verso 2}
Are you [D]ever burdened with a [G]load of [D]care?
Does the cross seem [A]heavy you are [E7]called to [A]bear?
[D]Count your many blessings, [G]every doubt will [D]fly,
and you will be [A]singing as the [A7]days go [D]by.

{Refrão}
[D]Count your blessings, [G]name them one by [D]one;
count your blessings, [E7]see what God hath [A]done!
[D]Count your blessings, [G]name them one by [D]one,
and it will sur[A]prise you what the [A7]Lord hath [D]done.`
    ),
    H(
      "h-vision",
      "Be Thou My Vision",
      "Hino irlandês (trad. M. Byrne / E. Hull)",
      "Consagração",
      "D",
      "1905 / 1912 · domínio público",
      `
{Verso 1}
[D]Be Thou my [G]Vision, O [D]Lord of my [G]heart;
[G]naught be all [A]else to me, [Bm]save that Thou [A]art;
[G]Thou my best [D]Thought, by [G]day or by [A]night,
[G]waking or [D]sleeping, Thy [A]presence my [D]light.

{Verso 2}
[D]Be Thou my [G]Wisdom, and [D]Thou my true [G]Word;
[G]I ever [A]with Thee and [Bm]Thou with me, [A]Lord;
[G]Thou my great [D]Father, [G]I Thy true [A]son;
[G]Thou in me [D]dwelling, and [A]I with Thee [D]one.

{Verso 3}
[D]Riches I [G]heed not, nor [D]man's empty [G]praise,
[G]Thou mine in[A]heritance, [Bm]now and al[A]ways:
[G]Thou and Thou [D]only, [G]first in my [A]heart,
[G]High King of [D]Heaven, my [A]Treasure Thou [D]art.

{Verso 4}
[D]High King of [G]Heaven, my [D]victory [G]won,
[G]may I reach [A]Heaven's joys, [Bm]O bright Heaven's [A]Sun!
[G]Heart of my [D]own heart, what[G]ever be[A]fall,
[G]still be my [D]Vision, O [A]Ruler of [D]all.`
    ),
    H(
      "h-leaning",
      "Leaning on the Everlasting Arms",
      "Elisha A. Hoffman",
      "Oração e confiança",
      "G",
      "1887 · domínio público",
      `
{Verso 1}
What a [G]fellowship, what a joy divine,
[C]leaning on the ever[G]lasting arms;
what a blessedness, what a peace is mine,
[A7]leaning on the [D7]everlasting [G]arms.

{Refrão}
[G]Leaning, leaning,
[C]safe and secure from [G]all alarms;
[G]leaning, leaning,
[A7]leaning on the [D7]everlasting [G]arms.

{Verso 2}
Oh, how [G]sweet to walk in this pilgrim way,
[C]leaning on the ever[G]lasting arms;
oh, how bright the path grows from day to day,
[A7]leaning on the [D7]everlasting [G]arms.

{Refrão}
[G]Leaning, leaning,
[C]safe and secure from [G]all alarms;
[G]leaning, leaning,
[A7]leaning on the [D7]everlasting [G]arms.

{Verso 3}
What have [G]I to dread, what have I to fear,
[C]leaning on the ever[G]lasting arms?
I have blessed peace with my Lord so near,
[A7]leaning on the [D7]everlasting [G]arms.

{Refrão}
[G]Leaning, leaning,
[C]safe and secure from [G]all alarms;
[G]leaning, leaning,
[A7]leaning on the [D7]everlasting [G]arms.`
    )
  ];

  const K = (id, titulo, artista, cat, tom) => ({ id, titulo, artista, cat, tom: tom || "", tomOrig: tom || "", cp: "", pd: false });
  const CATALOGO = [
    K("c-castelo", "Castelo Forte", "Hino (Lutero · trad. J. E. von Hafe)", "Hinos", "D"),
    K("c-santo3", "Santo! Santo! Santo!", "Hino (R. Heber · trad. J. G. da Rocha)", "Hinos", "D"),
    K("c-maisperto", "Mais Perto Quero Estar", "Hino (S. F. Adams · trad. J. G. da Rocha)", "Hinos"),
    K("c-soufeliz", "Sou Feliz com Jesus", "Hino (H. G. Spafford)", "Hinos"),
    K("c-contabencaos", "Conta as Bênçãos", "Hino (J. Oatman Jr.)", "Hinos"),
    K("c-rudecruz", "Rude Cruz", "Hino (G. Bennard)", "Santa Ceia"),
    K("c-grandioso", "Grandioso És Tu", "Hino (C. Boberg · S. K. Hine)", "Adoração"),
    K("c-porqueelevive", "Porque Ele Vive", "Bill e Gloria Gaither (Harpa Cristã)", "Hinos"),
    K("c-noitefeliz", "Noite Feliz", "Hino (F. Gruber)", "Natal"),
    K("c-ressuscitame", "Ressuscita-me", "Aline Barros", "Adoração"),
    K("c-sondame", "Sonda-me, Usa-me", "Aline Barros", "Consagração"),
    K("c-rendido", "Rendido Estou", "Aline Barros", "Consagração"),
    K("c-consagracao", "Consagração", "Aline Barros", "Consagração"),
    K("c-recomecar", "Recomeçar", "Aline Barros", "Adoração"),
    K("c-jireh", "Jeová Jireh", "Aline Barros", "Celebração"),
    K("c-galileu", "Galileu", "Fernandinho", "Adoração"),
    K("c-novahistoria", "Uma Nova História", "Fernandinho", "Celebração"),
    K("c-fazchover", "Faz Chover", "Fernandinho", "Espírito Santo"),
    K("c-teussonhos", "Teus Sonhos", "Fernandinho", "Adoração"),
    K("c-todascoisas", "Todas as Coisas", "Fernandinho", "Adoração"),
    K("c-lugarsecreto", "Lugar Secreto", "Gabriela Rocha", "Adoração"),
    K("c-meatraiu", "Me Atraiu", "Gabriela Rocha", "Adoração"),
    K("c-atos2", "Atos 2", "Gabriela Rocha", "Espírito Santo"),
    K("c-creiocura", "Creio que Tu És a Cura", "Gabriela Rocha", "Oração e confiança"),
    K("c-teusantonome", "Teu Santo Nome", "Gabriela Rocha", "Adoração"),
    K("c-aclame", "Aclame ao Senhor", "Diante do Trono", "Celebração"),
    K("c-precisodeti", "Preciso de Ti", "Diante do Trono", "Adoração"),
    K("c-aguas", "Águas Purificadoras", "Diante do Trono", "Santa Ceia"),
    K("c-teagradeco", "Te Agradeço", "Diante do Trono", "Celebração"),
    K("c-manancial", "Manancial", "Diante do Trono", "Adoração"),
    K("c-apaixonar", "Quero Me Apaixonar", "Diante do Trono", "Adoração"),
    K("c-bracospai", "Nos Braços do Pai", "Diante do Trono", "Oração e confiança"),
    K("c-sotuessanto", "Só Tu És Santo", "Morada", "Adoração"),
    K("c-tudosobre", "É Tudo Sobre Você", "Morada", "Adoração"),
    K("c-bondade", "Bondade de Deus", "Isaías Saad", "Adoração"),
    K("c-raridade", "Raridade", "Anderson Freire", "Adoração"),
    K("c-acalma", "Acalma o Meu Coração", "Anderson Freire", "Oração e confiança"),
    K("c-souhumano", "Sou Humano", "Bruna Karla", "Oração e confiança"),
    K("c-deuscuida", "Deus Cuida de Mim", "Kleber Lucas", "Oração e confiança"),
    K("c-restitui", "Restitui", "Toque no Altar", "Oração e confiança"),
    K("c-deuspromessas", "Deus de Promessas", "Toque no Altar", "Celebração"),
    K("c-caminhodeserto", "Caminho no Deserto", "Soraya Moraes", "Adoração"),
    K("c-ardeoutravez", "Arde Outra Vez", "Thalles Roberto", "Espírito Santo")
  ];

  const CATS = [
    "Adoração",
    "Celebração",
    "Consagração",
    "Oração e confiança",
    "Espírito Santo",
    "Santa Ceia",
    "Hinos",
    "Salmos",
    "Natal",
    "Páscoa",
    "Infantil",
    "Minhas"
  ];

  const SAMPLE = {
    id: "s1",
    titulo: "Pastor da minha casa",
    artista: "Exemplo do app",
    cat: "Adoração",
    tom: "G",
    tomOrig: "G",
    cp: SAMPLE_SONG,
    pd: true,
    fonte: "Letra de exemplo escrita para o app"
  };
  const BUILTIN = [SAMPLE, ...HINOS, ...CATALOGO];

  return { SAMPLE_SONG: SAMPLE_SONG, HINOS: HINOS, CATALOGO: CATALOGO, CATS: CATS, SAMPLE: SAMPLE, BUILTIN: BUILTIN };
});
