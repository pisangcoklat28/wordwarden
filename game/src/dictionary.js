// dictionary.js — the words WORDWARDEN accepts, and how it checks a cast.
// The base list below is a hand-built vocabulary of common English words,
// written for this game in alphabetical blocks, plus a block of short words
// (the casts a player reaches for first). At load it grows itself with the
// regular endings of English (-s, -es, -ies, -ed, -d, -ing, -er, -est, -ly,
// -ness), so plurals and verb forms a player naturally tries are accepted
// without listing every one. A cast must be at least 3 letters and stand in
// the grown set.

const BLOCK_A_F = `
abandon able about above abroad absent absorb abstract absurd abuse accent
accept access accident account accuse achieve acid acquire across act action
active actor actual acute adapt add address adjust admire admit adopt advance
advice advise affair affect afford afraid after again age agency agent ago
agree ahead aid aim air alarm album alcohol alert alike alive all alley allow
almost alone along aloud already also alter always amazing ambition amount
amuse analysis ancient anger angle angry animal announce annual another answer
anxiety any apart apology apparent appeal appear apple apply appoint approach
approve april arch area argue arise arm army around arrange arrest arrive
arrow art article artist ashamed aside ask asleep aspect assault assess asset
assign assist assume assure athlete attach attack attempt attend attract
audience author authority autumn available average avoid awake award aware
awful awkward baby back badge bag bake balance ball ban band bank bar bare
bargain bark barn base basic basket bath battle bay beach beak beam bean bear
beard beast beat beauty become bed bee beef beer before beg behave behind
belief bell belong below belt bench bend benefit beside best bet better
between beyond bias bid big bike bill bind bird birth bit bite black blade
blame blank blast blaze bleed bless blind block blood blow blue board boat
body boil bold bolt bomb bond bone book boost boot border born borrow boss
both bother bottle bottom bound bowl box brain branch brave bread break
breath breeze brick bride brief bright bring broad broke broken brother brown
brush bubble bucket budget build bullet bunch burden burn burst bury bus bush
business busy butter button buy buyer cable cage cake calendar call calm
camera camp campaign campus can canal cancel cancer candidate candle cap
capable capital captain capture car carbon card care career careful carpet
carry cart case cash cast cat catch cattle cause cease ceiling celebrate cell
cent center century ceremony certain chain chair challenge champion chance
change channel chapter charge charity chart chase cheap check cheese chef
chemical chest chicken chief child choice choose church circle cite citizen
city civil claim class classic clean clear clerk clever click client climate
climb clinic clock close cloth cloud club clue coach coal coast coat code
coffee coin cold collapse collect college color column combat come comedy
comfort command comment commercial commit committee common company compare
compete complain complete complex component computer concentrate concept
concern concert condition conference confidence confirm conflict confuse
congress connect consider consist constant construct consult contact contain
content contest context continent continue contract contrast contribute
control convert cook cool cope copy core corn corner correct cost cottage
cotton couch council count county couple course court cousin cover crack
craft crash crazy cream create credit crew crime crisis critic crop cross
crowd crucial cry culture cup cure curious current curtain curve custom cut
cute cycle dad daily dairy damage dance danger dare dark date daughter dawn
day dead deal dear death debate debt decade decide decision declare decline
deep deer defeat defend define degree delay deliver demand democracy
demonstrate dense deny department depend deposit depression depth deputy
derive describe desert design desk desperate destroy detail detect determine
develop device diagram dialogue die diet differ difficult dig digital
dimension dinner direct dirt dirty disable disappear disaster discipline
discount discover discuss disease dish dismiss display distance distinct
district divide doctor document dog dollar domestic dominant donate door dose
double doubt dozen draft drag drama draw dream dress drift drink drive drop
drug dry duck due dull dust duty each eager ear early earn earth ease east
easy eat economic edge edition editor educate effort egg either elbow elder
elect element elephant else embrace emerge emergency emotion emphasis employ
employee empty enable encounter end enemy energy enforce engage engine
engineer english enhance enjoy enormous enough ensure enter entire entrance
entry environment episode equal equipment era error escape especially essay
essential establish estate estimate ethics evaluate even evening event every
evidence evil exact exam example exceed excellent except exchange excite
excuse executive exercise exhibit exist exit expect expense experience expert
explain explode export expose express extend extra extreme eye fabric face
fact factor factory fade fail fair faith fall false familiar family famous
fan fancy fantastic far farm farmer fashion fast fat fate father fault
favorite fear feature federal fee feed feel fellow female fence festival few
fiction field fierce fifth fight figure file fill film final finance find
fine finger finish fire firm first fish fit fitness five fix flag flame flash
flat flavor flee fleet flesh flight float flood floor flow fluid fly focus
fog folk follow food foot force foreign forest forget fork form formal format
former forth fortune forward found foundation four fraction frame framework
free freeze frequent fresh friend frog front frost fruit fuel full fun
function fund funny furniture future
`;

const BLOCK_G_P = `
gain galaxy gallery game gap garage garden gas gate gather gear gender gene
general generate generation gentleman gently genuine gesture get ghost giant
gift girl give glad glance glass global glove glow goal god gold golden golf
good government governor grab grace grade grain grand grant grape graph grasp
grass grateful gray great green greet grief grin grip grocery ground group
grow growth guarantee guard guess guest guide guilty guitar gun guy habit
habitat hair half hall hand handle hang happen happy hard hardly hat hate
have head health healthy hear heart heat heavy heel height helicopter hell
hello helmet help helpful hen her here hero herself hey hidden high
highlight highway hill him himself hint hire history hit hockey hold hole
holiday holy home honest honor hope horizon horn horror horse hospital host
hotel hour house how however huge human humor hunt hurry hurt husband ice
icon idea ideal identify identity ignore ill illegal illustrate image imagine
immediate immigrant impact implement implication imply importance important
impose impress improve incident include income increase indeed index indicate
individual industrial industry infant infection inflation influence inform
ingredient initial injure inner innocent input inquiry insect inside insight
insist inspire install instance instead institution insurance intellectual
intend intense intention interaction interest internal international internet
interpret interrupt interview into introduce invent invest involve iron island
issue item itself jacket jail january japanese jazz jeans jet jewel job join
joint joke journal journey joy judge juice july jump junior jury just keep
key kick kid kill kind king kiss kitchen knee knife knock know knowledge lab
label labor lack ladder lady lake lamp land landscape lane language lap large
largely laser last late later latin laugh laundry law lawn lawsuit layer lay
lead leaf league lean learn leather leave lecture left leg legal legend
legislation lemon lend length lens less lesson let letter level liberal
library license lie life lifestyle lifetime lift light like likely limit line
link lion lip liquid list listen literally literature little live load loan
local locate lock log logic lonely long look loose lose loss lot loud love
lover low lower luck lucky luggage lunch lung machine mad magazine magic mail
main major make male mall man manage manner manufacturer many map march
margin mark market marriage married marry mask mass master match material
math matter mayor meal mean meanwhile measure meat mechanism media medicine
medium meet member memory mental mention menu mere merely mess metal meter
method middle might mild mile military milk mill mind mine minister minor
minute miracle mirror miss mistake mix mode model modest mom moment money
monitor month mood moon moral more moreover morning mortgage most mostly
mother motion motor mount mouse mouth move movie much multiple murder muscle
museum music must mutual myself mystery myth naked name narrow nation native
natural nature near nearby nearly neck need negative negotiate neighbor
neither nerve nervous net network never nevertheless new news newspaper next
nice night nine noble nobody nod noise nomination none nonetheless normal
north northern nose not note nothing notice notion novel now nuclear number
nurse nut object obligation observation observe obtain obvious occasionally
occupation occur ocean odd off offense offer officer often oil old olympic
once one onion online only onto open operate opinion opponent opportunity
oppose option orange order ordinary organ organic organization origin other
others otherwise ought ourselves outcome outer outfit outline output outside
oven over overall overcome owe own owner pace pack package page pain paint
pair palace pale panel panic paper parent park parking part participant
participate particular partner party pass passenger passion past patch path
patience patient pattern pause pay payment peace peak peanut peer pen penalty
people pepper perception perfect perform perhaps period permanent permission
permit person personal personality perspective persuade pet phase phenomenon
philosophy phone photo photograph phrase physical piano pick picture pie
piece pig pile pilot pin pink pipe pitch place plan plane planet planning
plant plastic plate platform play please pleasure plenty plot plus pocket
poem poet poetry point police policy political poll pollution pool poor pop
popular population port portion pose position positive possess possibility
post pot potato potential pound pour poverty power powerful practical prayer
precisely predict prefer pregnancy pregnant preparation prepare presence
present president press pressure pretend prevent previous price pride priest
primarily prime principal print prior prison private prize probably problem
procedure proceed process produce profession professor profile profit program
progress project promise promote prompt proof proper property proposal
propose prospect protect proud prove provide psychology public publication
publish pull punishment purchase pure purpose pursue push put
`;

const BLOCK_Q_Z = `
qualify quality quarter quickly quiet quit quite quote race racial radio rail
rain raise range rank rapid rare rate rather ratio reach react read ready
real realm rear reason rebel recall receive recent recently recognize
recommend record recover red reduce refer reflect reform refuse regard region
register regret regular regulate reinforce reject relate relation
relationship relax release relevant relief rely remain remember remind remote
remove repeat replace reply report represent republic request require
research resemble reservation resident resist resolution resolve resort
resource respect respond response responsibility rest restaurant restore
restrict result retain retire return reveal revenue review revolution reward
rice rich rid ride rifle right ring riot rise risk rival river road rock
role roll romantic roof room root rope rose rough roughly round route routine
row rub rude rule run rural rush sad safe sail salad salary sale salt same
sample sanction sand satisfaction sauce save saving say scale scan scared
scenario scene schedule scheme scholar school science scope score scratch
screen script sea search season seat second secret section sector secure see
seed seek seem segment seize select self sell send senior sense sensitive
sentence separate sequence series serious serve session set setting settle
settlement seven several severe sex shade shadow shake shall shame shape
share sharp sheep sheet shelf shell shelter shift shine ship shirt shock shoe
shoot shop shore short shot should shoulder shout show shower shut sick side
sigh sight sign signal significance silent silk silly silver similar simple
simply since sing singer single sink sir sister sit site situation six size
ski skill skin slave sleep slice slide slight slip slope slow small smart
smell smile smoke smooth snake snap snow soccer social society sock sodium
soft software soil solar soldier solid solution solve some son song soon
sophisticated sorry sort soul sound soup source south southern space spare
speak speaker special species specific speech speed spend sphere spin spirit
split spokesman sport spot spread spring square squeeze stability staff stage
stair stand star stare start state statement station statistics status stay
steady steal steel stem step stick still stir stock stomach stop store storm
story stove straight strange strategic stream street strength stress stretch
strict strike string strip stroke strong structure struggle student studio
study stuff stupid style subject submit substance succeed such sudden suffer
sufficient sugar suggest suicide suit summer super supply support suppose
supreme sure surface surgery surprise surround survey survive suspect sustain
swear sweep sweet swim swing symbol symptom system table tactic tail take
tale talent talk tall tank tap tape target task taste tax tea teach team tear
technical technology teen telephone telescope tell temperature temporary ten
tend tension tent term terrible territory terror test text than thank that
theater their theme themselves then theory therapy there therefore these
thick thief thin thing think third those though thought thousand threat three
throat through throw thus ticket tide tie tight tile till time tiny tire
tired title tobacco today toe together tomato tomorrow ton tone tongue
tonight tool tooth top topic toss total touch tough tour toward tower town
toy trace track trade tradition traffic trail train transfer transform
transition translate travel treat treaty tree trend trial tribe trick trigger
trip troop trouble truck true truly trust truth try tube tunnel turn twelve
twenty twice twin two type typical ugly ultimate ultimately unable uncertain
uncle under undergo understand unemployment unexpected unfortunately uniform
union unique unit united universe university unknown unless unlikely until
unusual upon upper urban urge use used useful user usual vacation valley
valuable value variable various vary vast vegetable vehicle venture version
versus very vessel veteran via victim victory video view village violate
violence violent virtually virus visible vision visit visual vital voice
volume volunteer vote voter vulnerable wage wait wake walk wall wander want
war warm warn wash waste watch water wave way weak wealth wealthy weapon wear
weather wedding week weekly weigh weird welcome welfare well west western
wet whatever wheat wheel when whenever where whereas whether which while
whisper white who whole whom whose why wide widely wife wild will willing win
wind window wine wing winner winter wipe wire wisdom wise wish withdraw
within without witness woman wonder wood wooden word work worker working
works workshop world worried worry worth would wound wrap wrist write writer
wrong yard yeah year yell yellow yes yesterday yet yield young your yours
yourself youth zone zoo
`;

const SHORT_WORDS = `
ace act add age ago aid aim air ale all and ant ape app apt arc are arm art
ash ask ate ave awe axe bad bag ban bar bat bay bed bee beg bet bib bid big
bin bit bow box boy bud bug bun bus but buy cab can cap car cat cod cog con
cop cow coy cry cub cue cup cur cut dab dam day den dew did die dig dim dip
doc dog dot dry dub due dug dye ear eat eel egg ego elf elk elm end era ere
err eve ewe eye fan far fat fax fed fee few fig fin fir fit fix flu fly foe
fog for fox fry fun fur gag gal gap gar gas gay gel gem get gig gin git god
goo got gum gun gut guy gym had hag ham has hat haw hay hen her hew hex hey
hid him hip his hit hob hod hoe hog hon hop hot how hub hue hug hum hun hut
ice ide ilk ill imp ink inn ion ire irk ivy jab jag jam jar jaw jay jet jew
jib jig job joe jog jot joy jug jut keg ken ket key kid kin kip kit lab lad
lag lam lap law lax lay lea led lee leg lei let leu lev lex ley lid lie lip
lit lob log loo lop lot lou low mad mae mag man map mar mas mat maw max may
med meg mel mem men mes met mew mic mid mig mil mim min mir mis mix mob mod
mol mom mon moo mop mor mos mot mow mud mug mul mum mun mur mus mut nab nag
nam nan nap nar nat nay neb ned nee neg nem nen nep ner nes net new nib nid
nig nil nim nin nip nis nit nix nob nod nog nom non nop nor nos not nov now
nub nud nug nul num nun nur nus nut oak oar oat obe obi odd ode off oft ohm
oho oil oka old ole one opt ora orb orc ord ore org ort ova ove owe owl own
oxo oxy pad pal pan par pat paw pay pea ped pee peg pen pep per pes pet pew
pic pid pie pig pin pip pir pis pit piu pix ply pod poe pog poi pol pom poo
pop pow pro pry pub pud pug pul pum pun pup pur pus put rad rag rai raj ram
ran rap rat raw ray reb rec red ree ref reg rei rel rem ren rep res ret rev
rex rib rid rif rig rim rin rio rip ris rit rob roc rod roe rog rol rom ron
roo rop ros rot row rub rud rue rug rum run rup rus rut sad sag sal sam san
sap sar sat saw sax say sea sec sed see seg sel sem sen sep ser ses set sew
sex sha she shi sho shu shy sib sic sid sie sig sik sil sim sin sip sir sis
sit six ska ski sky slab slam slap sled slid slim slip slot slow slug slum
slur smug smut snag snap snip snit snob snog snot snow snub snug sob soc sod
sog sol som son sop sor sos sot sou sow sox soy spa spy stab stag stam stan
stap star stat stay stem step stew stir stub stud stun sty sub sud sue sug
sum sun sup tab tad tag tam tan tap tar tat tax tea ted tee tel ten tep ter
tes tet tex tha the thi tho thu thy tib tic tid tie tig tik til tim tin tip
tir tis tit toa toc tod toe tog toi tol tom ton too top tor tos tot tou tow
tox toy tre tri tro tru try tub tud tue tug tuh tui tuk tul tum tun tup tur
tus tut tuu tux tuy twa two tye ugh uke ulna umm una uni uno uns ups urn usa
use ute uts vac van var vas vat vav vaw vee veg vet vex via vid vie vig vim
vin vis viz voe vol von vow vox wad wae wag wan wap war was wat waw wax way
web wed wee wen wet wha who wig win wit woe wok won woo wow wry yag yah yak
yam yap yaw yay yea yee yeh yek yel yen yeo yep yer yes yet yew yid yin yip
yod yon you yow yuh yuk yum yun yup zag zap zax zed zee zep zex zig zil zim
zin zip zir zis zit zoe zoo zug zun
`;

const SUPPLEMENT = `
dragon castle wizard spell quest sword shield knight ember raven wolf eagle
spider goblin troll ogre dwarf fairy pixie witch warlock potion scroll rune
wand spear forge anvil cauldron elixir charm curse jinx quartz ruby opal
onyx jade amber ivory ebony thorn briar fern sage mint basil thyme violet
tulip daisy lily iris poppy lotus orchid jasmine lilac aster pony mare foal
colt steed bridle saddle reign crown throne scepter sceptre tiara diadem
velvet satin linen wool cloak robe gown hood cape veil sandal kettle ladle
spatula whisk broom barrel crate woven tapestry pillow blanket quilt towel
soap lantern torch beacon hearth chimney attic cellar dungeon vault crypt
tomb grave coffin altar shrine temple chapel abbey monastery convent hermit
pilgrim monk bishop pope cardinal saint angel demon devil sprite sylph nymph
dryad satyr centaur griffin griffon phoenix unicorn pegasus kraken hydra
chimera sphinx minotaur cyclops titan mithril adamant sting bathroom bedroom
spoon scarf thunder lightning rainbow sunshine moonlight starlight daylight
twilight midnight midday afternoon birthday doll kite stone pond mountain
cliff cave jungle plain meadow goat goose toad lizard turtle shark whale
dolphin octopus crab shrimp snail butterfly worm beetle moth mosquito rabbit
monkey giraffe zebra hippo rhino crocodile alligator penguin squirrel
raccoon skunk beaver otter moose buffalo camel donkey mule ox bull calf lamb
kitten chick duckling gosling tadpole larva pupa cocoon nest burrow lair
hive colony herd flock swarm gaggle parliament
`;

const RAW = `${BLOCK_A_F} ${BLOCK_G_P} ${BLOCK_Q_Z} ${SHORT_WORDS} ${SUPPLEMENT}`
  .split(/\s+/)
  .filter((w) => /^[a-z]+$/.test(w));

/** Grow the base list with regular English endings. */
function grow(words) {
  const set = new Set(words);
  const add = (w) => { if (w.length >= 3 && w.length <= 12) set.add(w); };
  for (const w of words) {
    add(w + 's');
    if (/(s|x|z|ch|sh)$/.test(w)) add(w + 'es');
    if (/[^aeiou]y$/.test(w)) { add(w.slice(0, -1) + 'ies'); add(w.slice(0, -1) + 'ied'); }
    if (w.endsWith('e')) { add(w + 'd'); add(w.slice(0, -1) + 'ing'); }
    else {
      add(w + 'ed'); add(w + 'ing');
      if (/^[^aeiou]*[aeiou][^aeiouwx]$/.test(w) && w.length <= 5) {
        const d = w + w[w.length - 1];
        add(d + 'ed'); add(d + 'ing'); add(d + 'er');
      }
    }
    add(w + 'er'); add(w + 'ers'); add(w + 'est'); add(w + 'ly'); add(w + 'ness');
  }
  return set;
}

export const WORD_SET = grow(RAW);
export const BASE_COUNT = RAW.length;

/** Is this string a word the game accepts? (Case-insensitive, 3+ letters.) */
export function isWord(text) {
  const w = String(text).toLowerCase();
  return w.length >= 3 && WORD_SET.has(w);
}
