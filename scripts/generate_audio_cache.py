import asyncio
import base64
import subprocess
import tempfile
from pathlib import Path

import edge_tts
import imageio_ffmpeg
from aiohttp.client_exceptions import ClientError


VOICE = "en-US-JennyNeural"
RATE = "-8%"
edge_available = True

PAPERS = {
    "001": {
        "reading": "Last Saturday, Anna took a train to visit her cousin. Her journey started early in the morning. When she got to the station, she checked her ticket and walked to platform 3. There were many passengers, and the train was very crowded. Anna had a small suitcase as her luggage, so it was easy to carry. The train had a short delay, but her seat was quite comfortable. In the end, she arrived at her cousin's town at 11:30. She was happy because she didn't miss lunch with her cousin.",
        "words": [
            "journey",
            "delay",
            "platform",
            "luggage",
            "ticket",
            "passenger",
            "comfortable",
            "crowded",
            "arrive",
            "miss",
        ],
    },
    "002": {
        "reading": "Mia's class started a project about the environment. Their teacher asked them to protect their town by changing one daily habit. Mia decided to use less plastic and always carry a bottle from home. Her friend Leo tried to recycle paper and cans. The students also wanted to reduce food waste at lunch. A local shop helped them by putting up posters about pollution. After one month, the class saved water and energy, and they felt proud of their small changes.",
        "words": [
            "environment",
            "recycle",
            "pollution",
            "protect",
            "waste",
            "energy",
            "local",
            "reduce",
            "plastic",
            "habit",
        ],
    },
    "003": {
        "reading": "Lily had a headache and a stomachache on Monday morning, so her mother made an appointment with a doctor. At the clinic, the nurse checked Lily's temperature and asked her to sit with another patient. The doctor said Lily did not need strong medicine, but she should rest and drink warm water. He also gave her advice about sleep, food, and light exercise. Lily wanted to recover quickly, so she followed the doctor's words. After three days, she felt healthy again and went back to school.",
        "words": [
            "appointment",
            "medicine",
            "temperature",
            "headache",
            "stomachache",
            "healthy",
            "exercise",
            "patient",
            "recover",
            "advice",
        ],
    },
    "004": {
        "reading": "Nina wanted to improve her English before an important exam. Her favourite subject was science, but English felt difficult. Her teacher asked her to join a short course after school and practise reading for twenty minutes every day. Nina did her homework carefully and wrote down each mistake in a small notebook. When she did not understand a sentence, she asked the teacher to explain it again. At the end of the month, Nina's mark was higher, and her result made her feel proud.",
        "words": [
            "subject",
            "improve",
            "exam",
            "mark",
            "explain",
            "practise",
            "mistake",
            "course",
            "result",
            "homework",
        ],
    },
    "005": {
        "reading": "Amy went to a small cafe with her father after school. A friendly customer was asking about the price of a sandwich. Amy looked at the menu and wanted to choose something fresh. The fruit salad was cheap, but the pasta was more expensive. Her father had a discount card, so they could save some money. Amy decided to order the fruit salad and a bottle of water. After they paid, the waiter gave them a receipt. Amy learned to check the price before buying food.",
        "words": [
            "customer",
            "receipt",
            "price",
            "discount",
            "fresh",
            "order",
            "menu",
            "choose",
            "expensive",
            "cheap",
        ],
    },
    "006": {
        "reading": "Tom wanted a weekend job at the town library, so he went there for an interview. The manager was friendly, but she had a busy morning and asked Tom to wait before their meeting. Tom did not feel bored because he looked at posters for a reading activity. One poster invited students to volunteer on Saturdays. Tom said reading was his hobby, and helping younger children sounded exciting. After the meeting, the manager told Tom he could start next week. Tom was happy because the job matched his free time.",
        "words": [
            "interview",
            "manager",
            "meeting",
            "busy",
            "boring",
            "exciting",
            "hobby",
            "activity",
            "volunteer",
            "job",
        ],
    },
    "007": {
        "reading": "Grace used her tablet for homework every evening. One day, the screen went dark, and she could not read an online message from her teacher. Grace thought the device had a serious problem, but her brother checked it calmly. He said the battery was empty and helped her charge it. After ten minutes, the tablet worked again. Grace was happy because the repair was simple and did not cost money. She learned that a useful device still needs care, and she promised to charge it before studying.",
        "words": [
            "repair",
            "screen",
            "device",
            "online",
            "message",
            "battery",
            "charge",
            "useful",
            "simple",
            "problem",
        ],
    },
    "008": {
        "reading": "On Saturday, Ben's football team went to a small stadium for an important match. Their coach told every player to warm up carefully and listen to each other. The match was part of a school competition, so many families came to watch. Ben's team did not start well and nearly lost the first half. During the break, the coach asked them to stay calm and train their minds, not only their bodies. In the second half, Ben scored the last goal, and his team won the game. They did not win a big prize, but they felt proud because they worked together.",
        "words": [
            "match",
            "team",
            "coach",
            "player",
            "competition",
            "stadium",
            "train",
            "win",
            "lose",
            "prize",
        ],
    },
    "009": {
        "reading": "Emma and her friends planned a picnic in the park on Sunday. On Saturday evening, Emma checked the weather forecast because the sky looked cloudy. The forecast said Sunday morning would be windy, but the afternoon might be sunny. Emma packed an umbrella and a raincoat just in case. On Sunday, a short storm came before lunch, so the friends waited at home. They did not cancel the picnic because the sun came out later. In the afternoon, the weather was warm and bright, and everyone enjoyed their food under the trees.",
        "words": [
            "weather",
            "forecast",
            "umbrella",
            "raincoat",
            "cloudy",
            "sunny",
            "windy",
            "storm",
            "picnic",
            "cancel",
        ],
    },
    "010": {
        "reading": "Leo was visiting a new city and did not know which direction to take to the science museum. A woman at a nearby cafe told him to walk along the pavement until he reached the corner. The traffic was busy, so Leo used the crossing carefully. He then walked over a small bridge and saw the museum opposite a library. At first, he went to the wrong entrance, where a guard showed him the correct one. After his visit, Leo left through the exit beside the gift shop. He was pleased because he could now find his way around the area.",
        "words": [
            "direction",
            "entrance",
            "exit",
            "bridge",
            "traffic",
            "pavement",
            "nearby",
            "corner",
            "crossing",
            "opposite",
        ],
    },
    "011": {
        "reading": "Sophie was nervous about singing at the school show. Her aunt and uncle came early to support her, and another relative brought her a small card. Before the show, Sophie became upset because she forgot one line of the song. Her uncle told her not to argue with herself and reminded her to trust her preparation. Her aunt stayed cheerful and practised the difficult line with her. Sophie sang well and felt grateful for her family's help. After the show, everyone celebrated together, and Sophie understood that kind support can make a difficult moment easier.",
        "words": [
            "relative",
            "aunt",
            "uncle",
            "cheerful",
            "nervous",
            "upset",
            "grateful",
            "argue",
            "support",
            "trust",
        ],
    },
    "012": {
        "reading": "Ella needed smart clothes for a family celebration. At a shop, she first tried a blue sweater with a black skirt, but the sweater was the wrong size. Next, she put on a short jacket and a pair of trousers. They fit her well and looked smart without being too formal. The jacket also had a useful pocket for her phone. Ella usually preferred casual clothes, so she was pleased that the outfit felt comfortable. Before leaving, she bought warm gloves for the cold evening. She chose the jacket and trousers because they looked good and were easy to wear.",
        "words": [
            "jacket",
            "sweater",
            "trousers",
            "skirt",
            "gloves",
            "pocket",
            "size",
            "fit",
            "smart",
            "casual",
        ],
    },
    "013": {
        "reading": "Noah's Saturday chore was to help clean the flat before his grandparents arrived. He began by putting books back on the shelf and clothes in the cupboard to make his room tidy. Then he used a cloth to dust the desk and sweep the kitchen floor. His sister loaded the dishwasher while their father started the laundry. Noah wanted to vacuum the living room, but the machine was broken. He went next door to borrow one from a neighbour. Working together made every chore quicker, and the family finished before lunch. Noah felt pleased when the flat looked clean and welcoming.",
        "words": [
            "chore",
            "tidy",
            "sweep",
            "dust",
            "laundry",
            "dishwasher",
            "vacuum",
            "shelf",
            "cupboard",
            "borrow",
        ],
    },
    "014": {
        "reading": "Liam's school held a concert on Friday evening. He walked onto the stage with his guitar and felt nervous when he saw the large audience. His music teacher, a professional musician, reminded him to listen to the rhythm and enjoy the melody. The guitar was Liam's favourite instrument, and he had practised for weeks. When it was time to perform, he took a slow breath and began to play. At the end of the song, everyone started to clap. Liam smiled because the concert had gone well, and he was proud that he had stayed calm on stage.",
        "words": [
            "concert",
            "stage",
            "audience",
            "instrument",
            "guitar",
            "musician",
            "perform",
            "clap",
            "rhythm",
            "melody",
        ],
    },
    "015": {
        "reading": "Emma's family were travelling abroad for the first time. They used an airline website to reserve their seats and accommodation near the beach. On the morning of their departure, they arrived at the airport early. Emma checked that her passport was safely in her bag. After receiving her boarding pass, she looked at the departure screen to find the correct gate. Their destination was Lisbon, a city Emma had always wanted to visit. When they arrived, a friendly tourist helped the family read a map. Emma felt excited because the holiday had begun smoothly.",
        "words": [
            "airline",
            "airport",
            "passport",
            "boarding",
            "departure",
            "destination",
            "abroad",
            "reserve",
            "accommodation",
            "tourist",
        ],
    },
    "016": {
        "reading": "Oliver spent the weekend with his aunt in the countryside. On Saturday morning, they followed a narrow path into a quiet forest. They climbed a small hill and saw a high mountain beyond the green valley. Oliver stopped several times to photograph the beautiful scenery. His aunt showed him signs of local wildlife, including a fox's footprints near a stream. The area felt peaceful because there were no cars or crowds. After lunch, they decided to explore another path beside the trees. Oliver returned home tired but happy and wanted to visit the countryside again.",
        "words": [
            "countryside",
            "forest",
            "mountain",
            "valley",
            "path",
            "hill",
            "wildlife",
            "scenery",
            "peaceful",
            "explore",
        ],
    },
    "017": {
        "reading": "On Tuesday, Mei visited the town library to find a book for her reading club. A librarian recommended a novel by a local author. Mei read the first chapter and liked the story, although she usually chose science books instead of fiction. She also picked up a magazine and found an article about how books are made. For her school project, she checked a reference book for facts about printing. The librarian explained that the local author hoped to publish another novel next year. Mei took the novel home and planned to recommend it to her friends after she had finished it.",
        "words": [
            "novel",
            "author",
            "chapter",
            "recommend",
            "fiction",
            "magazine",
            "article",
            "librarian",
            "reference",
            "publish",
        ],
    },
    "018": {
        "reading": "Rosa's class visited a small gallery to see a collection of work by young artists. Her favourite exhibit was a colourful painting of the sea. Near it stood a sculpture made from old metal objects. A student artist explained how she had made the sculpture. Rosa also noticed a portrait of the artist's grandfather and a quick pencil sketch beside it. The sketch showed the first idea for the portrait. At the end of the visit, the class helped design a poster to display their own work at school. Rosa wanted to return to the gallery with her family.",
        "words": [
            "exhibit",
            "painting",
            "sculpture",
            "artist",
            "gallery",
            "portrait",
            "sketch",
            "design",
            "display",
            "collection",
        ],
    },
    "019": {
        "reading": "Every autumn, Lina's town holds a small food festival. This year, her class received an invitation to help at the opening ceremony. They had a week to prepare. On Friday, Lina and her friends decorated the hall with paper flowers and welcomed each guest at the door. Lina's family has a tradition of making apple cakes for the festival, so she brought some to share. After the ceremony, everyone celebrated with music and food. Lina gave her teacher a small gift: a card signed by the whole class. The teacher smiled, but the biggest surprise came when the visitors voted Lina's class cake table their favourite. Lina felt proud of the work they had done together.",
        "words": [
            "invitation",
            "ceremony",
            "decorate",
            "guest",
            "celebrate",
            "tradition",
            "festival",
            "gift",
            "surprise",
            "prepare",
        ],
    },
    "020": {
        "reading": "On Wednesday, Maya's class visited a school laboratory. A scientist helped them do an experiment with water and salt. First, the children used simple equipment to measure two cups of water. Then they added salt to one cup and watched the mixture carefully. They wanted to observe what happened when both cups were placed in a warm room. By Friday, the water in each cup had disappeared, but salt remained in one. The class did not discover a new kind of salt. Instead, they found evidence that the salt had not disappeared with the water. Maya wrote down the result and decided to do more research about how water changes into gas.",
        "words": [
            "scientist",
            "experiment",
            "laboratory",
            "discover",
            "observe",
            "measure",
            "mixture",
            "evidence",
            "research",
            "equipment",
        ],
    },
    "021": {
        "reading": "On Saturday, Ben followed his aunt's recipe for an apple cake. He checked every ingredient before starting: apples, flour, eggs and a little sugar. His aunt warmed the oven while Ben washed the fruit. He cut the apples into thin slices and put each slice in a bowl. Next, he stirred the eggs into the flour and added the apples. The cake needed to bake for thirty minutes. The warm apple flavour filled the kitchen, but Ben waited until the cake had cooled before taking a taste. He cut one portion for his aunt and another for himself. That evening, they served the rest of the cake to their neighbours. Everyone asked Ben to write down the recipe.",
        "words": [
            "recipe",
            "ingredient",
            "oven",
            "bake",
            "slice",
            "stir",
            "flavour",
            "taste",
            "portion",
            "serve",
        ],
    },
    "022": {
        "reading": "Last Sunday, Eva and her father travelled to a small town on the coast. They walked from the harbour to a sandy beach and watched a boat leave for an island. Eva found a pink shell near the shore, but her father asked her to leave it there for other visitors to see. At noon, the tide began to rise and each wave reached farther up the sand. A lifeguard told everyone to move their bags away from the water. Eva had put on sunscreen before leaving home, but her father reminded her to put on more after lunch. They stayed behind the safety flags and spent the afternoon drawing the boats instead of swimming.",
        "words": [
            "coast",
            "wave",
            "tide",
            "shell",
            "sand",
            "shore",
            "lifeguard",
            "sunscreen",
            "island",
            "harbour",
        ],
    },
    "023": {
        "reading": "On Saturday, Leo joined his family at a campsite beside a lake. He carried a backpack and helped put up a tent. Before their hike, his sister used a compass to check the trail on a map. Leo packed a torch because they might return after sunset. They collected dry firewood, but the park guide explained that a campfire was not allowed near the trees. Instead, they ate sandwiches under a wooden shelter. Rain began during the walk, so they followed the marked trail back to the campsite. Leo was glad they had checked the rules and carried the right things.",
        "words": [
            "campsite",
            "tent",
            "campfire",
            "torch",
            "backpack",
            "trail",
            "hike",
            "compass",
            "shelter",
            "firewood",
        ],
    },
    "024": {
        "reading": "At her grandmother's birthday party, Nia brought a camera to take pictures. Her uncle showed her how to clean the lens and focus on a person's face. Nia wanted to capture the moment when Grandma blew out the candles. Her first image was dark because the room was dim and she had not used the flash. She tried again when Grandma opened a gift near the window. This time, the light was better, and Nia took a clear photograph of her grandmother smiling. Later, they printed the picture and placed it in a family album. For Nia, the photograph was more than an image: it was a happy memory of a day spent together.",
        "words": [
            "camera",
            "photograph",
            "lens",
            "focus",
            "capture",
            "album",
            "memory",
            "moment",
            "flash",
            "image",
        ],
    },
    "025": {
        "reading": "On Monday, Aisha's class started a small garden behind school. Each pupil put one seed into a pot filled with soil. They learned that a root grows downward and a stem grows upward. A green leaf appeared first; later the plant produced a yellow flower. Aisha wanted to grow beans too, but the teacher asked her to wait until the next lesson. They pulled out a weed that was taking space from the young plants. Every Friday they checked the soil and watered it. At the end of term, they planned to harvest the beans and share them with the school kitchen.",
        "words": [
            "seed",
            "soil",
            "root",
            "stem",
            "leaf",
            "flower",
            "grow",
            "harvest",
            "pot",
            "weed",
        ],
    },
    "026": {
        "reading": "On Friday, Maya's class visited an ancient castle. A guide met them at the main gate and showed them a thick stone wall. The castle's tall tower gave guards a clear view of the road. The guide explained that a king and a queen had lived there centuries ago. A knight once protected the entrance, but the suit of armour they saw was only a copy. Maya liked history, so she asked how people had carried water to the tower. The guide said workers had used buckets from a nearby well. Before leaving, the class drew the castle and wrote one fact they had learned.",
        "words": [
            "castle",
            "tower",
            "gate",
            "wall",
            "king",
            "queen",
            "knight",
            "history",
            "ancient",
            "guide",
        ],
    },
    "027": {
        "reading": "On Saturday, Ben's class visited a small theatre. A director showed them a script for a new comedy about a lost dog. Each actor practised a different character. Ben watched one funny scene and noticed how a bright costume helped him recognise the dog owner. After the visit, the class went to a cinema to see a short film made from the same story. The film had different actors, but the ending was the same. Ben preferred the play because he could see the actors right in front of him. On Monday, he wrote a review for the school newspaper.",
        "words": [
            "theatre",
            "cinema",
            "film",
            "actor",
            "character",
            "comedy",
            "scene",
            "script",
            "director",
            "costume",
        ],
    },
    "028": {
        "reading": "On Monday, Leo rode his bicycle to school. He wore a helmet and stopped when the red signal appeared. A pedestrian was waiting to cross the road, so Leo let her go first. Nearby, a driver slowed down because the street was busy. His little brother was in the car with a seatbelt on. The driver said that high speed can be a danger near a school. Leo was careful, and everyone reached the school safely. Later, the class discussed how a small mistake could cause an accident. They made posters to remind other children to look both ways before crossing.",
        "words": ["helmet", "bicycle", "signal", "accident", "careful", "driver", "pedestrian", "seatbelt", "speed", "danger"],
    },
    "029": {
        "reading": "On Sunday, Emma visited her aunt's farm. Her aunt is a farmer who grows vegetables and looks after animals. In the morning, Emma saw a tractor moving slowly across a field. A cow stood near the barn, and her aunt explained how to milk it safely. Several sheep were eating grass nearby. Emma learned that their wool can be used to make warm clothes. A chicken walked past her boots as she carried water to the barn. Before lunch, Emma helped collect vegetables from the field. She enjoyed the fresh air but realised that a farmer's work begins early and takes a lot of care.",
        "words": ["farm", "farmer", "barn", "tractor", "field", "cow", "sheep", "chicken", "wool", "milk"],
    },
    "030": {
        "reading": "On Tuesday, Amy went to the post office with her father. She wanted to post a birthday card to her cousin. She put the card in an envelope, wrote her cousin's address clearly on it, and added a stamp. Her father had a parcel for his friend. The package was too large for the mailbox outside, so he handed it to a worker at the counter. The worker asked for the sender's name and explained that delivery would take three days. Amy's cousin called on Friday to say she had received the card. Amy was glad it had arrived before the birthday party.",
        "words": ["parcel", "envelope", "stamp", "address", "delivery", "post", "package", "sender", "receive", "mailbox"],
    },
    "031": {
        "reading": "On Friday evening, Nina and her mother arrived at a small hotel near the sea. Nina's mother had made a reservation online. At reception, a member of staff checked their names and gave them a key. They waited in the lobby while another family checked in. Their room was on the third floor, so they took the lift. In the morning, breakfast was served downstairs from seven to ten. Nina liked the fresh fruit and warm bread. When she left her scarf in the dining room, a staff member brought it back to her. Nina thanked him for the friendly service before they went to the beach.",
        "words": ["hotel", "reservation", "reception", "lobby", "key", "lift", "floor", "breakfast", "staff", "service"],
    },
    "032": {
        "reading": "On Saturday, Tom's class visited an aquarium. A visitor beside Tom pointed to a large tank where a shark swam past a rock. Tom could see its tall fin above its back. In another tank, small fish moved through green seaweed and around a piece of coral. Then the class watched a jellyfish floating slowly in the water. At noon, a worker explained how the team would feed the animals. The worker asked everyone to wait quietly and never throw food into the tanks. Tom had hoped to see a dolphin, but that part of the aquarium was closed for cleaning. He took notes so he could tell his sister about the animals later.",
        "words": ["aquarium", "tank", "shark", "dolphin", "jellyfish", "coral", "seaweed", "fin", "feed", "visitor"],
    },
    "033": {
        "reading": "On Sunday, Maya visited the zoo with her brother. A keeper showed them a map and explained that each enclosure had space for its animals. First, they saw a giraffe reaching up for leaves and a zebra standing nearby. An elephant splashed water onto its back. Later, a monkey climbed a rope while a lion rested in the shade. Maya's brother liked the penguin area best because he could watch the birds swim. A sign explained how the zoo tried to make each habitat suitable for the animals. Before leaving, Maya thanked the keeper and drew a picture of the giraffe in her notebook.",
        "words": ["zoo", "enclosure", "keeper", "giraffe", "elephant", "monkey", "penguin", "lion", "zebra", "habitat"],
    },
    "034": {
        "reading": "After school, Mia and Ben went to the playground. A long queue had formed beside the slide, so they waited for their turn. Mia wanted to climb the wooden ladder, but she checked that the child ahead of her had moved away first. Ben tried to balance on a low beam. Then they took turns on the swing and played together on the seesaw. Their little sister made a castle in the sandpit. A sign listed one important rule: do not push other children. When a younger child asked for a turn, Mia stepped aside and smiled. Everyone had more fun because they shared the space and played carefully.",
        "words": ["playground", "slide", "swing", "seesaw", "sandpit", "climb", "balance", "turn", "queue", "rule"],
    },
    "035": {
        "reading": "Lily joined the school newspaper team on Monday. The editor asked her to write about a new reading corner. Lily acted as a reporter and spoke to three students about it. She checked each fact with a teacher, who was another useful source. In her first draft, Lily wrote that the corner was the best place in school, but the editor said that was an opinion, not a fact. Together they chose a clear headline: New Reading Corner Opens. The deadline was Thursday, so Lily finished the story on Wednesday evening. A visiting journalist later read the newspaper and praised the team for checking their information carefully.",
        "words": ["newspaper", "headline", "editor", "reporter", "deadline", "fact", "source", "opinion", "draft", "journalist"],
    },
    "036": {
        "reading": "On Saturday morning, Sam visited a bakery with his grandmother. The baker showed them how to make bread. First, she mixed flour, water and yeast to make dough. She let the dough rest before shaping one large loaf and several small rolls. While the bread cooked, Sam chose a fruit pastry for his grandmother. When the loaf was ready, it had a golden crust. The baker said the rolls would be ready ten minutes later. Sam wanted to take the hot bread home at once, but his grandmother suggested waiting until it was cool enough to carry. They thanked the baker and left with a loaf, two rolls and the pastry.",
        "words": ["bakery", "bread", "flour", "dough", "baker", "loaf", "pastry", "yeast", "crust", "roll"],
    },
    "037": {
        "reading": "On Friday evening, Ella's science club met at school to look at the night sky. Their teacher brought a telescope and showed them the moon. She explained that the moon travels around the Earth, while the Earth is a planet that travels around the sun. The sun is a star, not a planet. Inside the classroom, the children watched a short video about an astronaut travelling into space in a rocket. A diagram showed the moon's orbit around the Earth. Ella drew the diagram in her notebook and wrote down one question: why does the moon look different on some nights? The teacher promised to discuss it at their next meeting.",
        "words": ["planet", "star", "moon", "telescope", "space", "astronaut", "rocket", "orbit", "earth", "sky"],
    },
    "038": {
        "reading": "On Tuesday, Leo visited the dentist for a checkup. One tooth hurt when he ate something cold. The dentist looked at his teeth and found a small cavity. She explained that his gum was healthy, but the cavity needed treatment. Leo was worried, so she told him what she would do before she started. Afterwards, she showed him how to brush each tooth with a little toothpaste. She also taught him to floss gently between his teeth and rinse his mouth with water. Leo promised to practise every evening. When he left, he could smile again because he understood how to care for his teeth.",
        "words": ["dentist", "tooth", "brush", "toothpaste", "floss", "cavity", "checkup", "gum", "rinse", "smile"],
    },
    "039": {
        "reading": "On Saturday, Nora went to the swimming pool for her first lesson. She put on her swimsuit and goggles, then met the instructor beside the shallow end. He asked the beginners to stay in one lane. First, Nora held the side of the pool and learnt to float on her back. Next, she kicked gently while the instructor walked beside her. Her friend wanted to dive from the edge, but the instructor explained that diving was only allowed in the deep end and not during this lesson. After half an hour, Nora got out, dried herself with a towel and told her friend that she felt more confident in the water.",
        "words": ["pool", "swimsuit", "goggles", "instructor", "lane", "dive", "float", "shallow", "deep", "towel"],
    },
    "040": {
        "reading": "On Monday, Ben took his bicycle to a small workshop because the back tyre was flat. A mechanic found a puncture caused by a sharp piece of glass. She used a tool to remove the glass, repaired the tyre and filled it with air using a pump. While she worked, Ben noticed that one pedal was loose and the chain made a noise. The mechanic tightened the pedal and cleaned the chain. She also checked each wheel, the handlebar and the brakes before Ben rode away. She explained that a brake should stop the bicycle smoothly, and Ben should test it in a quiet place first. Ben thanked her and promised to check his bicycle regularly.",
        "words": ["mechanic", "pedal", "tyre", "brake", "chain", "wheel", "pump", "puncture", "handlebar", "tool"],
    },
    "041": {
        "reading": "On Sunday morning, a snowflake landed on Mia's window. Outside, frost covered the grass and a thin layer of ice made the path slippery. Mia put on her coat and scarf before going out with her brother. Their father used a shovel to clear the path so nobody would fall. In the garden, the children made a snowman and gave it a carrot nose. Mia rolled a small snowball, but she did not throw it at anyone. They wanted to ride a sled down the hill, yet their father asked them to wait until he checked that the hill was safe. By evening, the cold weather began to freeze the water in a bowl outside, so everyone went indoors for a warm drink.",
        "words": ["snowflake", "snowman", "sled", "scarf", "frost", "ice", "slippery", "freeze", "shovel", "snowball"],
    },
    "042": {
        "reading": "On Friday, Ava's class visited the local fire station. A firefighter showed them a hose, a ladder and a fire extinguisher. She explained that the hose carries water, while an extinguisher can put out a small fire when used by a trained adult. Then she played the sound of a fire alarm. The children practised how to evacuate their classroom calmly: leave their bags, follow the teacher and go to the meeting point outside. Ava asked what to do if she saw smoke. The firefighter said to move away, tell an adult and call the emergency number with an adult's help. Firefighters can rescue people, but children should never go back into a burning building. The class thanked her for the lesson.",
        "words": ["firefighter", "fire", "hose", "ladder", "alarm", "smoke", "rescue", "emergency", "extinguisher", "evacuate"],
    },
    "043": {
        "reading": "On Tuesday, Emma went to the pharmacy with her father. She had a cough and a fever, and their doctor had given them a prescription. The pharmacist checked the prescription and asked whether Emma had any allergy. Her father explained that she was allergic to one ingredient, so the pharmacist checked the medicine carefully with the doctor. She showed them a bottle of syrup and a packet of tablets, but said they should only take the medicine the doctor had approved. She pointed to the label and explained where the written instructions were. Emma's father asked about the correct dose, and the pharmacist checked the doctor's directions before answering. They thanked her and went home to rest.",
        "words": ["pharmacy", "pharmacist", "prescription", "dose", "label", "tablet", "syrup", "allergy", "cough", "fever"],
    },
    "044": {
        "reading": "On Thursday afternoon, the school orchestra met for a rehearsal. Their conductor asked everyone to listen before starting. Maya played the violin, Ben played the flute, and Leo played the trumpet. At the back, a student tapped a drum to keep a steady beat. The piano joined them for the second piece. At first, the trumpet was too loud, so the conductor asked Leo to play more softly. The instruments then sounded better in harmony. After the break, the school choir came in to practise a song with the orchestra. Maya felt nervous about Saturday's concert, but the rehearsal helped her feel ready. The conductor thanked everyone for listening to one another.",
        "words": ["orchestra", "conductor", "violin", "flute", "drum", "trumpet", "rehearsal", "harmony", "piano", "choir"],
    },
    "045": {
        "reading": "On Wednesday, Mia's class held a debate about whether homework should be shorter. Their teacher acted as the moderator and gave each student time to speak. Mia's argument was that shorter homework would leave more time for reading. Leo had a different viewpoint: some practice at home helped him remember new ideas. He said he could disagree with Mia while still showing respect. Neither student tried to persuade the other by shouting; they listened and asked questions instead. At the end, the moderator invited everyone to vote. More students agreed with Mia, but the class's conclusion was not that all homework should disappear. They suggested a short weekly plan that left time for both practice and reading.",
        "words": ["debate", "argument", "agree", "disagree", "moderator", "persuade", "respect", "conclusion", "viewpoint", "vote"],
    },
    "046": {
        "reading": "On Saturday, Lily visited a flower shop to choose a gift for her grandmother. The florist showed her a bouquet of roses and tulips, but Lily wanted one bright sunflower in the middle. The florist added it and tied the bouquet with a blue ribbon. Lily noticed a soft fragrance from the roses. One red petal had fallen onto the counter, so the florist gently moved it aside. Near the window, a branch with a pink blossom stood in a glass vase. Lily liked the vase too, but it was too heavy to carry on the bus. She bought the bouquet and asked her grandmother to put it in a vase at home. Her grandmother smiled when she saw the flowers.",
        "words": ["florist", "bouquet", "vase", "petal", "rose", "tulip", "sunflower", "fragrance", "ribbon", "blossom"],
    },
    "047": {
        "reading": "On Saturday, Anna and her father visited a shoe shop because her old sneakers were too small. Anna wanted a new pair for school. The assistant brought a blue sneaker in two sizes and asked her to try both shoes on. Anna tied each shoelace and walked around the shop. One shoe felt loose at the heel, so she tried the smaller pair. She checked the sole to see whether it would be comfortable on wet paths. In the mirror, she liked the blue colour. Nearby, her father looked at a leather boot for winter, while Anna's little brother admired a light sandal for summer. Anna chose the smaller pair of sneakers and thanked the assistant for helping her compare them.",
        "words": ["shoe", "shoelace", "sole", "heel", "pair", "sneaker", "boot", "sandal", "leather", "mirror"],
    },
    "048": {
        "reading": "On Monday, Ben joined the school chess club. The teacher put a board on the table and helped everyone arrange each piece. She showed Ben how a pawn usually moves forward, while a bishop travels diagonally and a rook travels in straight lines. Ben's opponent was Maya, who had played before. Ben wanted to make his first move quickly, but Maya suggested looking at the whole board first. Ben chose a simple strategy: keep his pieces safe while making space for his bishop. During the game, he lost a pawn but learnt from the mistake. Neither player won before the club ended, so they agreed to call the game a draw. Ben said he would return next week to practise.",
        "words": ["chess", "board", "piece", "pawn", "bishop", "rook", "strategy", "opponent", "move", "draw"],
    },
    "049": {
        "reading": "On Friday, Mia's class held a charity sale in the school hall. Their aim was to raise money for new library books. Mia and Ben ran a stall with handmade bookmarks and small cakes. Mia had a budget of ten pounds for buying materials, so she kept each cost in a notebook. A visitor called the bookmarks a bargain because they were useful and inexpensive. When the visitor paid with a large note, Ben counted out the correct change, including two coins. Another classmate stood by a box to collect each donation. By the end of the afternoon, the class had raised enough money for several books. The teacher thanked everyone for helping and said they would share the final amount after checking the records.",
        "words": ["charity", "donation", "stall", "handmade", "bargain", "change", "coin", "budget", "collect", "raise"],
    },
    "050": {
        "reading": "On Saturday, Nora attended a pottery workshop with her aunt. A potter welcomed the group and gave each person an apron to protect their clothes. She explained that pottery is a craft made with clay. Nora pressed the soft clay into the shape of a small bowl. She used a wooden tool to make a leaf pattern on the outside and liked its rough texture. The potter said the bowl needed to dry before she could add a blue glaze. After that, only the potter would put it in the hot kiln. Nora could not take the bowl home that day, but the potter promised to send a message when it was ready. Nora washed her hands and thanked her aunt for the lesson.",
        "words": ["craft", "clay", "pottery", "potter", "kiln", "glaze", "apron", "texture", "pattern", "shape"],
    },
    "051": {
        "reading": "On Monday, Sam and his mother reached the airport security checkpoint early. An officer welcomed them and explained the screening process at that airport. Sam put his small bag in a tray, which moved along a belt into a scanner. The officer asked him to place a metal key in the tray too. His mother showed the officer a bottle of liquid from her bag and followed the instructions she was given. Sam then walked past a detector. It made a sound, so the officer calmly asked him to check his pockets. Sam found another small metal coin and placed it in a tray. After the check, they collected their things and thanked the officer. Sam was glad they had left enough time before their flight.",
        "words": ["security", "scanner", "tray", "belt", "metal", "liquid", "officer", "screening", "checkpoint", "detector"],
    },
}


async def save_audio(text: str, output: Path) -> None:
    global edge_available

    if output.exists():
        return

    output.parent.mkdir(parents=True, exist_ok=True)
    if edge_available:
        try:
            communicate = edge_tts.Communicate(text, VOICE, rate=RATE)
            await communicate.save(str(output))
            return
        except (ClientError, edge_tts.exceptions.NoAudioReceived):
            edge_available = False
            output.unlink(missing_ok=True)

    await asyncio.to_thread(save_windows_audio, text, output)


def save_windows_audio(text: str, output: Path) -> None:
    with tempfile.TemporaryDirectory() as temp_dir:
        wav_path = Path(temp_dir) / "speech.wav"
        escaped_text = text.replace("'", "''")
        escaped_path = str(wav_path).replace("'", "''")
        script = (
            "Add-Type -AssemblyName System.Speech; "
            "$speaker = New-Object System.Speech.Synthesis.SpeechSynthesizer; "
            "$speaker.SelectVoice('Microsoft Zira Desktop'); "
            "$speaker.Rate = -1; "
            f"$speaker.SetOutputToWaveFile('{escaped_path}'); "
            f"$speaker.Speak('{escaped_text}'); "
            "$speaker.Dispose();"
        )
        encoded = base64.b64encode(script.encode("utf-16le")).decode("ascii")
        subprocess.run(
            ["powershell.exe", "-NoProfile", "-EncodedCommand", encoded],
            check=True,
            capture_output=True,
        )
        subprocess.run(
            [
                imageio_ffmpeg.get_ffmpeg_exe(),
                "-y",
                "-loglevel",
                "error",
                "-i",
                str(wav_path),
                "-codec:a",
                "libmp3lame",
                "-q:a",
                "4",
                str(output),
            ],
            check=True,
            capture_output=True,
        )


async def main() -> None:
    root = Path("public/audio/papers")
    for paper_id, paper in PAPERS.items():
        await save_audio(paper["reading"], root / paper_id / "reading.mp3")
        for word in paper["words"]:
            await save_audio(word, root / paper_id / "words" / f"{word}.mp3")


if __name__ == "__main__":
    asyncio.run(main())
