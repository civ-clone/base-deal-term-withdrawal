import Effect from '@civ-clone/core-rule/Effect';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import TermChoices from '@civ-clone/core-deal/Rules/TermChoices';
import { choosing } from '@civ-clone/core-deal/criteria';
import Game from '@civ-clone/core-game/Game';
import WithdrawalTerm from './WithdrawalTerm';
import { defaultGame } from '@civ-clone/core-game/defaultGame';

/** Withdrawing units as a term in `game`. Which go, and where, is the rule set’s. */
export const register = (game: Game): void => {
  game.classes.register(WithdrawalTerm);

  game.rules.register(
    new TermChoices(
      'base-deal-term-withdrawal:choices',
      choosing(WithdrawalTerm),
      new Effect((from: Player, to: Player): Term[] => [
        new WithdrawalTerm(from, to),
      ])
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;
