// Goal pair, effort, starter minutes, budget, company, setting. Existing hobbies reuse the journal metadata.
export const groups=[
['Movement',[1,5,7],`Walking|Notice three landmarks on a familiar loop.
Running|Revisit a familiar route at a pace you enjoy.
Cycling|Map a quiet route and check bike fit.
Swimming|Try a supervised beginner session.
Gentle mobility|Repeat familiar, comfortable movements.
Calisthenics|Try a few familiar bodyweight movements at home.|042 20 011
Yoga|Try a gentle introductory class.|021 20 121
Table tennis|Borrow paddles and count your longest rally.|032 30 121`],
['Trails & travel',[0,3,11],`Trekking|Plan a short marked trail and check conditions with a friend.
Local history walks|Find the story of one building on your street.
Motorcycle touring|Plan two stops and take photos only while parked.
Route mapping|Sketch a route with three stops and a return time.|410 20 011
Geocaching|Look for a public cache on a permitted path.|401 30 0221
Travel journaling|Recall three details from an old trip photo.|120 15 010
Train spotting|Identify two trains from a public viewing point.|421 30 012
Camping|Practise setting up borrowed gear at a campsite.|232 180 2221`],
['Photo & film',[1,8,9],`Photo walks|Walk a familiar route. Take a wide shot, a detail and a final frame with your phone.
Photography|Shoot an object in two kinds of light.
Cinema|Notice how sound changes the mood of a short film.
Short films|Tell a three-shot story without dialogue.
Video editing|Make a 20-second sequence from three clips.|140 25 011
Storyboarding|Sketch a ride or a walk in six frames. Stick figures are enough. Pick the three shots you would film first.|140 20 011
Stop motion|Move an object between 12 photos and play them in order.|140 30 011
Photo essays|Choose five old photos and write a caption for each.|120 20 011`],
['Nature & sky',[1,2,4],`Birdwatching|Note the call, colours and movement of one bird.
Stargazing|Sketch a group of stars above a landmark.
Nature listening|List the sounds you hear from near to far.
Gardening|Find a sunny spot and plant a herb.
Cloud watching|Sketch how a cloud changes over ten minutes.|240 10 012
Tree identification|Photograph one leaf and the bark to identify later.|401 20 012
Nature journaling|Describe and draw the outline of a leaf.|120 15 010
Butterfly spotting|Record the butterflies visiting a patch of flowers.|421 20 012`],
['Art & craft',[2,3,11],`Sketching|Draw a cup without lifting your pencil.
Origami|Fold a paper boat from scrap paper.
Watercolour|Paint a skyline in just two colours.|120 25 111
Calligraphy|Write a favourite Telugu or English word in three styles.|120 15 011
Embroidery|Try one row of stitches on spare fabric.|120 30 111
Pottery|Shape a pinch pot in a beginner workshop.|121 60 221
Paper collage|Make a postcard from paper scraps.|120 20 011
Bookbinding|Fold loose sheets into a small notebook.|140 30 111`],
['Music & dance',[0,2,6],`Singing|Record yourself humming an original tune.
Social dancing|Try simple steps with a friend at a beginner class.
Chair dancing|Move comfortably to a beat while seated.
Dance at home|Repeat a short eight-count sequence.
Rhythm practice|Tap two different patterns in turn.|410 10 010
Field recording|Combine three outdoor sounds in one recording.|121 20 012
Keyboard|Explore three notes on a virtual keyboard.|140 15 011
Flute|Learn how to hold a flute in a beginner lesson.|140 30 211`],
['Clubs & people',[5,7,8],`Group walks|Invite a friend to choose a route together.
Film club|Compare favourite scenes with a friend.
Book club|Read a short story together and discuss the ending.
Podcast club|Compare one idea each from a shared episode.
Volunteering|Try a single event with a local group.|341 60 020
Improv|Take turns adding one sentence to a scene.|311 20 021
Public speaking|Give a two-minute talk about a place you love.|340 15 020
Quizzing|Exchange five questions on a shared interest.|340 20 020`],
['Games & sport',[0,6,9],`Badminton|Try cooperative rallies before playing for points.
Chess|Play one short game and revisit a turning point.
Carrom|Try a different opening each time.
Puzzle solving|Pick one puzzle and describe your approach.
Sudoku|Try an easy grid without a timer.|420 15 010
Crosswords|Solve three clues and write a new one.|420 15 010
Board games|Teach a friend the rules of a borrowed game.|340 45 021
Ultimate frisbee|Join a beginner group for a short session.|033 45 1221`],
['Words & languages',[2,6,11],`Telugu storytelling|Retell a family anecdote in Telugu in under two minutes.
Reading|Mark one line worth returning to.
Writing|Describe a familiar journey in 100 words.
Journaling|Write one observation, one feeling and one question.
Language practice|Describe your morning in five sentences in Spanish or another language.
Poetry|Describe the weather without naming it.|120 15 010
Translation|Translate your own paragraph into Telugu.|410 20 011
Letter writing|Share a memory with a friend in writing.|130 20 011`],
['Tech & design',[2,4,7],`Creative coding|Use loops and three colours to draw a pattern.|140 30 011
Data visualisation|Chart your favourite films by decade.|410 30 011
Game design|Invent a paper game using a single coin.|140 25 011
3D modelling|Model a cup with two shapes.|140 45 011
Pixel art|Draw a favourite object on a 16 by 16 grid.|120 20 011
Robotics|Simulate a robot following a path.|410 45 011
Digital archiving|Add dates and captions to ten photos.|420 20 011
Web design|Sketch one mobile screen for a personal project.|140 25 011`],
['Kitchen & home',[3,4,11],`Cooking|Change a single seasoning in a familiar dish.|121 30 011
Baking|Try a small batch of a family recipe.|141 60 111
Tea tasting|Compare two cups steeped for different lengths of time.|240 15 011
Coffee brewing|Compare two grind sizes with the same beans.|421 20 111
Food styling|Plate a snack two ways and photograph both.|121 15 011
Recipe collecting|Record a family recipe in a relative’s words.|430 20 021
Flower arranging|Compose an arrangement in three colours.|121 20 111
Mending|Reattach a button on an old shirt.|411 20 111`],
['Culture & roots',[1,4,8],`Oral history|Ask a relative about a childhood game. Get permission before recording.|340 25 020
Family history|Draw three generations and mark one question.|430 20 011
Muggu patterns|Sketch a dot grid and trace a looping design.|120 15 011
Heritage sketching|Draw a doorway from a photo of Warangal.|140 25 010
Folk music listening|Compare two Telangana folk performances.|240 20 011
Museum visits|Retell the story of one exhibit.|421 60 111
Textile appreciation|Compare patterns on two fabrics at home.|410 15 011
Coin collecting|Sort coins by year and design.|420 15 011`]
].map(([label,near,rows],id)=>({label,near,id,items:rows.split('\n').map(row=>{
 const [name,trial,meta]=row.split('|'),[a,m,b]=meta?.split(' ')||[]
 return {name,trial,option:meta?[name,...[...a].map(Number),+m,...[...b].map(Number)]:null}
})}))
export const additions=groups.flatMap(g=>g.items.map(x=>x.option).filter(Boolean))
