import {
  CombatRoll,
  CombatRollParams,
} from "../../../../combat-lib/combat-roll/combat-roll";
import { OPPONENT, placeGameObjects, SELF } from "../abstract.test";

it("registry", () => {
  const nsid = "unit:base/jns-hylarim";
  expect(TI4.unitModifierRegistry.getByNsid(nsid)?.getName()).toBe(
    "J.N.S. Hylarim"
  );
});

it("jns-hylarim", () => {
  placeGameObjects({
    self: ["unit:base/jns-hylarim"],
    selfUnits: new Map([["flagship", 1]]),
  });
  const params: CombatRollParams = {
    rollType: "spaceCombat",
    hex: "<0,0,0>",
    activatingPlayerSlot: OPPONENT,
    rollingPlayerSlot: SELF,
  };

  const combatRoll: CombatRoll = CombatRoll.createCooked(params);
  expect(combatRoll.self.hasUnit("flagship")).toBe(true);
  expect(combatRoll.self.unitAttrsSet.get("flagship")?.getName()).toBe(
    "J.N.S. Hylarim"
  );
  expect(combatRoll.getUnitModifierNames()).toEqual(["J.N.S. Hylarim"]);

  const spaceCombat = combatRoll.self.unitAttrsSet
    .get("flagship")
    ?.getSpaceCombat();
  expect(spaceCombat?.getHit()).toBe(6);
  expect(spaceCombat?.getCrit()).toBe(9);
  expect(spaceCombat?.getCritCount()).toBe(2);
});