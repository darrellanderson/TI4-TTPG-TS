import { CombatAttrs } from "../../../unit-attrs/combat-attrs";
import { CombatRoll } from "../../../../combat-lib/combat-roll/combat-roll";
import { UnitModifierSchemaType } from "../../../schema/unit-modifier-schema";

export const JNSHylarim: UnitModifierSchemaType = {
  name: "J.N.S. Hylarim",
  description: "Produce 2 extra hits on 9 or 10 before modifiers",
  owner: "self",
  priority: "adjust",
  triggers: [{ cardClass: "unit", nsidName: "jns-hylarim" }],
  applies: (combatRoll: CombatRoll): boolean => {
    return (
      combatRoll.getRollType() === "spaceCombat" &&
      combatRoll.self.hasUnit("flagship")
    );
  },
  apply: (combatRoll: CombatRoll): void => {
    const spaceCombat: CombatAttrs | undefined = combatRoll.self.unitAttrsSet
      .getOrThrow("flagship")
      .getSpaceCombat();
    if (spaceCombat) {
      spaceCombat.setCrit(9);
      spaceCombat.setCritCount(2);
    }
  },
};
