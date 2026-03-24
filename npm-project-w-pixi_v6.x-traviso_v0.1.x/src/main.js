import "./style.css";
import * as PIXI from "pixi.js";
import * as TRAVISO from "traviso.js";
import { gsap } from "gsap";

const pixiRoot = new PIXI.Application({
  width: 800,
  height: 600,
  backgroundColor: 0x6bacde,
});

document.body.appendChild(pixiRoot.view);

const instanceConfig = {
  mapDataPath: "/mapData/mapData.json",
  assetsToLoad: ["/assets/assets_map.json", "/assets/assets_characters.json"],
  engineInstanceReadyCallback: onEngineInstanceReady,
  tileSelectCallback: onTileSelect,
  objectSelectCallback: onObjectSelect,
  objectReachedDestinationCallback: onObjectReachedDestination,
  otherObjectsOnTheNextTileCallback: onOtherObjectsOnTheNextTile,
};

const engine = TRAVISO.getEngineInstance(instanceConfig, { logEnabled: true });

function onEngineInstanceReady() {
  pixiRoot.stage.addChild(engine);
}

function onTileSelect(_rowIndex, _columnIndex) {
  // Kept intentionally empty to match original example behavior.
}

function onObjectSelect(obj) {
  engine.moveCurrentControllableToLocation(obj.mapPos);
}

function onObjectReachedDestination(obj) {
  const objectsOnDestination = engine.getObjectsAtLocation(obj.mapPos);
  for (let i = 0; i < objectsOnDestination.length; i += 1) {
    if (objectsOnDestination[i].type === "10") {
      obj.changeVisual("flip", false, true, flipAnimFinished);
      break;
    }
  }
}

function flipAnimFinished(obj) {
  obj.changeVisualToDirection(obj.currentDirection, false);
}

function onOtherObjectsOnTheNextTile(_movingObject, objectsOnNewTile) {
  for (let i = 0; i < objectsOnNewTile.length; i += 1) {
    if (objectsOnNewTile[i].type === "12") {
      const boxAnim = createAndStartBoxAnim();
      engine.addCustomObjectToLocation(boxAnim, objectsOnNewTile[i].mapPos);
      engine.removeObjectFromLocation(objectsOnNewTile[i]);
    }
  }
}

function createAndStartBoxAnim() {
  const boxAnim = new PIXI.Container();
  const texture = PIXI.Texture.from("box.png");
  const boxes = [];

  for (let i = 0; i < 6; i += 1) {
    const box = new PIXI.AnimatedSprite([texture]);
    box.anchor.x = 0.5;
    box.anchor.y = 0.5;
    boxAnim.addChild(box);
    boxes.push(box);
  }

  const boxTargets = [
    [-75, -125],
    [-50, -100],
    [-25, -75],
    [25, -75],
    [50, -100],
    [75, -125],
  ];

  for (let i = 0; i < boxes.length; i += 1) {
    gsap.to(boxes[i].position, {
      duration: 0.5,
      x: boxTargets[i][0],
      y: boxTargets[i][1],
      ease: "back.out(1.7)",
    });
    gsap.to(boxes[i], { duration: 0.7, alpha: 0 });
  }

  return boxAnim;
}
