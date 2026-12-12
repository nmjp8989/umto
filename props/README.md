# Scene props

Open **Scenes** and choose a prop under **Props & furniture**. Click a placed object to select it. Drag to move it; green circles identify available targets. Small items snap to a hand, shoulder (bag), or tabletop. Drag a character onto a sofa or scooter to snap into a seated pose, **or drag the sofa/scooter underneath a character**. The green seat target is deliberately generous, so you can drop by the head as well as the hips. If a seat is hard to reach, click the character or furniture and use **Sit on Sofa**, **Ride Scooter**, or **Seat character** in its action panel. Select a cup held in a hand and press **Drink**. Select an occupied scooter and press **Ride across scene**, or drag the vehicle with its rider.

Controls also provide Attach, Detach, Stand up and Remove. Focus an object and use arrow keys to move it, Enter to inspect it, or Delete to remove a prop. Touch uses the same pointer controls. Clicks select without detaching; dragging an attached object detaches it first. Deleting furniture releases its occupants and detaches objects on it. An occupied hand/seat rejects another attachment.

Each background saves its own cast, object instances, positions and attachments in browser local storage. Switching settings restores that setting's arrangement. Picture and SVG exports include objects and omit selection guides. Browser data clearing removes saved arrangements.

## Everyday actions

In **Scenes**, set the first character to **Idle** and **Front** to try the following actions.

- Add a **Kitchen counter** and an **Apple**. Select the apple, choose **Pick up** with the first character’s right hand, then **Take a bite**. Choose **Put down on** and select the counter. The prop changes attachment at contact. An apple keeps its bite mark after saving.
- Add a **Courtyard door**. Use **Face character** to set a side profile, then choose **Open door** or **Close door**. The near hand must be free and the handle must stay ahead of the shoulder within reach. Use **Reverse hinge** for an approach from the other side.
- Add a **Tea tray** and use **Pick up** with both hands. Switch to walking or change the facing to carry it. Lift and set down a wide tray facing front. Move the counter in front of the character for a two-handed set-down. Both hands remain reserved while carrying.

The actions play immediately and save their resulting state. They do not create Timeline clips. Use **Attach to** for instant placement. Use the higher counter when the low table is beyond reach.

## Pass a prop

Drag two characters close together on the canvas. Attach a handheld item to the nearer hand of one character. Select the item and use **Pass to** to choose the other character’s free hand. The saved attachment changes when the hands meet. If the characters cannot reach, drag them closer or choose different hands.

**Watch Ekam bring water** opens a separate captioned example with a time slider. Open it directly with `?story=water`. It uses the same reach and transfer helpers in `interactions.js`. The dispenser, water level and camera moves are scripted for the example. The example leaves the editable cast intact.

## Add an asset

Place `name.svg` and `name.json` here. Use self-contained SVG paths/shapes and metadata matching the examples. A handheld asset defaults to gripping at its origin and may declare a local `grip` coordinate pair. Furniture uses a ground origin. Metadata declares its viewBox, display label, tags and named anchors. Each anchor has a six-number SVG matrix, accepted tags and capacity. Run `python tools/build_prop_catalog.py`, or push the source files and the asset workflow regenerates `catalog.js`.

`attachments.js` handles nested matrix transforms. `scene-props.js` connects the picker, drag/drop, compatibility rules, saved worlds and live wrist anchors. Characters have stable instance IDs independent of their preset. Sitting uses dedicated legs within the original body outline group. Riding aligns the pelvis with the seat, solves the existing arm joints toward the handlebar and positions feet at the footrest. These are limited-animation poses, not a physics simulation.

## Current scope

Available props include a cup, water glass, book, bag, low table, sofa, scooter, motorcycle, apple, counter, door and tea tray. Characters can hold, pass, carry, drink, sit and ride. Live anchors: both hands, shoulder, furniture surface, seat, handlebar and footrest. Characters keep held cups, books and bags when sitting. A seated character can accept additional handheld props: drag an item to either hand or drop it over the upper body to give it to a free hand. On the scooter, the free arm reaches the handlebar while the occupied arm holds the item. On the sofa, empty arms rest on the lap and the occupied arm lifts the item naturally. A seated character can use the **Drink** action without standing. The scooter pose faces right; the sofa pose faces front. The facing selector is locked while seated; standing restores the earlier view and action.

Mission puzzle rules and inventory integration are a separate layer; this update operates in the Scenes builder. Persistent SVG/JSON scene interchange and arbitrary user-defined interaction rules are not yet exposed in the UI.

Tests: `node tests/attachments.cjs`; browser integration: `CHROMIUM_PATH=/path/to/chromium node tests/scene-props.cjs` (requires Playwright).
