"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const Effect_1 = require("@civ-clone/core-rule/Effect");
const TermChoices_1 = require("@civ-clone/core-deal/Rules/TermChoices");
const criteria_1 = require("@civ-clone/core-deal/criteria");
const WithdrawalTerm_1 = require("./WithdrawalTerm");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
/** Withdrawing units as a term in `game`. Which go, and where, is the rule set’s. */
const register = (game) => {
    game.classes.register(WithdrawalTerm_1.default);
    game.rules.register(new TermChoices_1.default('base-deal-term-withdrawal:choices', (0, criteria_1.choosing)(WithdrawalTerm_1.default), new Effect_1.default((from, to) => [
        new WithdrawalTerm_1.default(from, to),
    ])));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map