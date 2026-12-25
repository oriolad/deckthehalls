# Ideas

Deck the Halls is for a little kid: fewer menus and less text, more things to tap that do something fun.

## New scenes

### Outdoors
1. **Snowman yard (backyard).** Build and dress a snowman: hat, scarf, carrot nose, button eyes, stick arms. Works like the closet's dress form (outfits, wraps, hats).
2. **Rooftop at night.** Santa's sleigh lands by the chimney; place reindeer, hang lights along the roof edge, put a star on the chimney. Sits above the attic on the map.
3. **Reindeer stable.** A small barn with reindeer to decorate (bells, blankets, name plaques) and feed carrots, like Kitty eating in the kitchen.
4. **Frozen pond.** Skaters, lanterns around the edge, a bench with a hot cocoa stand, ducks with scarves.

### Indoors
5. **Gingerbread house table.** Decorate a gingerbread house with gumdrops, candy canes, icing snow and candy windows.
6. **Kitty's corner.** Cat tree, cat bed, a stocking with Kitty's name, a collar bow, toy mice. Kitty could choose to nap there.
7. **Blanket fort.** Build a fort from blankets, pillows and string lights, with stuffed animals inside and a flashlight.
8. **Music corner.** A piano and jingle bells, carolers to place. Tapping the bells or keys plays notes.
9. **Bath time.** Bathtub full of bubbles, rubber ducks in Santa hats, a snowman towel.
10. **Santa's workshop (basement).** Elves, a toy conveyor belt, gift tags; tapping a toy wraps it into a present. Pairs with the wrapping room.

### Where they'd fit on the map
- Outdoors: snowman yard, stable and pond as a backyard row beside the front yard; the rooftop above the attic.
- Upstairs: room beside the study and kids' room for the bath and Kitty's corner.
- Workshop: a new level below the ground floor (the map stacks floors by level, `STOREY` in `game/map.js`), like the attic but below.

### Start with
1. Snowman yard: best match for a little kid; the dress-up system already exists.
2. Gingerbread house: simple to draw, mostly placing candy.
3. Kitty's corner: builds on the cat they already love.

## House map

1. **Kitty on the map.** Draw the cat in its room; tapping her goes there.
2. **Lights-on button.** One big button that darkens the map so string lights and candles glow.
3. **Stars per room instead of numbers.** Gold stars or sparkles that grow as a room fills up, replacing the decoration count badge. Bare rooms look a little grey and plain.
4. **Pictures on room labels.** A small icon on each label (tree, bed, bathtub, present) for kids who can't read yet.
5. **Hide-and-seek with Kitty.** Kitty hides in a random room; tap rooms on the map to find her, with a meow or hearts when found.
6. **Santa's sleigh flying over the map now and then.** Tapping it drops a surprise decoration in a room.
7. **Bigger tap targets.** A tapped room grows and wiggles before travelling there, so a wrong tap feels playful.

Start with 1 and 2.

Left out on purpose (menus and settings a small child won't use): floor filter, show/hide labels, find-a-decoration search, pinch-zoom. Saving the map as a picture could come back later as a parents-only option.
