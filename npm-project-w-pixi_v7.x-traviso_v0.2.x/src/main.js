import "./style.css";
import * as PIXI from "pixi.js";
import * as TRAVISO from "traviso.js";

const pixiRoot = new PIXI.Application({
  width: 800,
  height: 600,
  backgroundColor: 0x6bacde,
});

document.body.style.margin = "0";
document.body.style.padding = "0";
document.body.appendChild(pixiRoot.view);

let engine;

const instanceConfig = {
  mapDataPath: "/mapData/mapData.json",
  assetsToLoad: [
    "/assets/assets_map.json",
    "/assets/assets_characters.json",
    "/assets/btn_centralize.png",
    "/assets/btn_zoomIn.png",
    "/assets/btn_zoomOut.png",
    "/assets/btn_centralizeToObject.png",
    "/assets/btn_focusToObject.png",
  ],
  engineInstanceReadyCallback: onEngineInstanceReady,
};

engine = TRAVISO.getEngineInstance(instanceConfig);

function onEngineInstanceReady() {
  pixiRoot.stage.addChild(engine);

  // Create controls like static example 4.
  const btnZoomIn = new PIXI.Sprite(PIXI.Texture.from("/assets/btn_zoomIn.png"));
  const btnZoomOut = new PIXI.Sprite(PIXI.Texture.from("/assets/btn_zoomOut.png"));
  const btnCentralize = new PIXI.Sprite(
    PIXI.Texture.from("/assets/btn_centralize.png"),
  );
  const btnCentralizeToObject = new PIXI.Sprite(
    PIXI.Texture.from("/assets/btn_centralizeToObject.png"),
  );
  const btnFocusMapToObject = new PIXI.Sprite(
    PIXI.Texture.from("/assets/btn_focusToObject.png"),
  );

  pixiRoot.stage.addChild(btnZoomIn);
  pixiRoot.stage.addChild(btnZoomOut);
  pixiRoot.stage.addChild(btnCentralize);
  pixiRoot.stage.addChild(btnCentralizeToObject);
  pixiRoot.stage.addChild(btnFocusMapToObject);

  // Position controls.
  btnZoomIn.position.x = 8;
  btnZoomOut.position.x = btnZoomIn.position.x + btnZoomIn.width + 8;
  btnCentralize.position.x = btnZoomOut.position.x + btnZoomOut.width + 8;
  btnCentralizeToObject.position.x = btnCentralize.position.x + btnCentralize.width + 8;
  btnFocusMapToObject.position.x =
    btnCentralizeToObject.position.x + btnCentralizeToObject.width + 8;

  // Make buttons clickable.
  for (const btn of [
    btnZoomIn,
    btnZoomOut,
    btnCentralize,
    btnCentralizeToObject,
    btnFocusMapToObject,
  ]) {
    btn.interactive = true;
    btn.eventMode = "static";
    btn.cursor = "pointer";
  }

  // Wire click handlers.
  btnZoomIn.on("pointertap", () => engine.zoomIn());
  btnZoomOut.on("pointertap", () => engine.zoomOut());
  btnCentralize.on("pointertap", () => engine.centralizeToCurrentExternalCenter());
  btnCentralizeToObject.on("pointertap", () => engine.centralizeToObject(engine.getCurrentControllable()));
  btnFocusMapToObject.on("pointertap", () => engine.focusMapToObject(engine.getCurrentControllable()));
}
