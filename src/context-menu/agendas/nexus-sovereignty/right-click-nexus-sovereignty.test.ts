import { MockCard, MockContainer, MockGameObject, MockPlayer } from "ttpg-mock";
import {
  ACTION_FETCH_GAMMA_WORMHOLE,
  NEXUS_SOVEREIGNTY_NSID,
  GAMMA_WORMHOLE_TOKEN_NSID,
  RightClickNexusSovereignty,
} from "./right-click-nexus-sovereignty";
import { Container, GameObject, Player } from "@tabletop-playground/api";

it("constructor/init", () => {
  new RightClickNexusSovereignty().init();
});

it("custom action", () => {
  const token: GameObject = MockGameObject.simple(GAMMA_WORMHOLE_TOKEN_NSID);
  const container: Container = new MockContainer({ templateMetadata: "container:pok/exploration", items: [token] });

  expect(container.getItems()).toContain(token);

  new RightClickNexusSovereignty().init();

  const card: MockCard = MockCard.simple(NEXUS_SOVEREIGNTY_NSID);
  process.flushTicks();

  const player: Player = new MockPlayer();
  card._customActionAsPlayer(player, ACTION_FETCH_GAMMA_WORMHOLE);

  expect(container.getItems()).not.toContain(token);
});
