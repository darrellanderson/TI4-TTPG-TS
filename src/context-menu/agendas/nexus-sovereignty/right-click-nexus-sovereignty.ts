import {
  Container,
  GameObject,
  Player,
  Vector,
} from "@tabletop-playground/api";
import { AbstractRightClickCard, Find, NSID } from "ttpg-darrell";

export const ACTION_FETCH_GAMMA_WORMHOLE: string = "*Fetch Gamma Wormhole Token";

export const NEXUS_SOVEREIGNTY_NSID: string = "card.agenda:pok/nexus-sovereignty";
export const GAMMA_WORMHOLE_TOKEN_NSID: string =
  "token.attachment.system:pok/wormhole-gamma";

export class RightClickNexusSovereignty extends AbstractRightClickCard {
  constructor() {
    const customActionHandler = (
      object: GameObject,
      _player: Player,
      identifier: string
    ): void => {
      if (identifier === ACTION_FETCH_GAMMA_WORMHOLE) {
        const pos: Vector = object.getPosition().add([0, 0, 3]);
        this.fetchGammaWormholeToken(pos);
      }
    };
    super(NEXUS_SOVEREIGNTY_NSID, ACTION_FETCH_GAMMA_WORMHOLE, customActionHandler);
  }

  fetchGammaWormholeToken(pos: Vector): void {
    const find: Find = new Find();
    const container: Container | undefined = find.findContainer(
      "container:pok/exploration"
    );
    if (container) {
      const gammaWormholeToken: GameObject | undefined = container
        .getItems()
        .find((item) => NSID.get(item) === GAMMA_WORMHOLE_TOKEN_NSID);
      if (gammaWormholeToken) {
        container.take(gammaWormholeToken, pos);
        gammaWormholeToken.setPosition(pos);
        gammaWormholeToken.snapToGround();
      }
    }
  }
}
