# All The Way Home
> Make sure all the piggies get to the market! Beware of the wolves who prefer their pork raw.

You control the Shepherd and it is your job to get all the piggies to the market. When a piggy sees you, it will start following you. Not close enough? You can whistle so that they come running (if they can hear you). Be careful, though, if a piggy cannot see or hear you, it will start wandering around. Wolves are lurking, ready to pounce and pig down on a piggy pie. Wolves are scared of the shepherd!

## Demo
Demo is available [here](https://hz-hbo-ict.github.io/ts-piggies/).


## Game Description

The game must be drawn on a full-screen canvas.

You should make use of appropriate abstraction/encapsulation and SOLID principles to build the game. It must implement the given GameLoop class. Input must be received from the given KeyListener class.

Make use of the Vector2 class to calcuate the distance and directions of game items.

At the start of the game, the Market is spawned at a random location on the screen. 10 pigs and 3 wolves are also spawned randomly on the screen. The shepherd is spawned in the middle of the screen.

You must control the shepherd using the keyboard. The shepherd moves at 0.4px per delta ms. TIP: When moving diagonally, remember to normalise the vector!

Pigs
 - The pigs will immediately start wandering. A pig will choose a random direction and start wandering at rate of 0.05px per delta ms.
 - If a pig is within 500 pixels from the shepherd, it will start moving toward the shepherd at a rate of 0.1px per delta ms.
 - If a pig is within 32px from the market, it will be home!
 - If a piggy wanders off-screen, it will suffer the fate nature has in store for it. 

Wolves 
 - Wolves will choose the closest piggy to it, and start moving toward the pig at a speed of 0.02px per delta ms.
 - When is wolf is 250px from a piggy, it will speed up to 0.07px per delta ms.
 - A wolf will eat a piggy when it is within 5px of the piggy.
 - If the wolf is within 250px from the player, it will move in the opposite direction at a rate of 0.45px per delta ms. This will happen no matter how close it is to a piggy.

Whistle
 - The shepherd can whistle by pressing the [Space] key. At the moment, an invisible "whistle" is dropped that will last for 1 second. 
 - Any piggy that is within 700px of a whistle will rush toward the whistle (not the shepherd) at a rate of 0.15px per delta ms.

The game is over once when all the piggies are home or when 30% of the total piggies have been eaten or wandered off.

By the way, the piggies that make it to the market, also eventually get eaten. But that's a different story!

## Technical Details

Class Diagram

![](./docs/classdiagram.svg)

# AI Disclaimer
Generative AI was used for the generation of assets (sprites) for this game. The code and game design were created by a real human!