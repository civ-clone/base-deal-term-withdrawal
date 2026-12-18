import Deal from '@civ-clone/core-deal/Deal';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import TermCarriedOut from '@civ-clone/core-deal/Rules/TermCarriedOut';
import TermInRules from '@civ-clone/core-deal/Rules/TermInRules';
import WithdrawalTerm from '../WithdrawalTerm';
import { checkDeal } from '@civ-clone/core-deal/settle';
import { choicesOf } from '@civ-clone/core-deal/terms';
import { expect } from 'chai';
import register from '../registerRules';

const setUp = () => {
  const game = new Game(),
    [a, b] = [new Player(game.rules), new Player(game.rules)];

  register(game);
  game.rules.register(new TermInRules(new Effect((): boolean => true)));

  return { a, b, game };
};

describe('WithdrawalTerm', (): void => {
  it('can be chosen by either', (): void => {
    const { a, b, game } = setUp(),
      [choice, ...rest] = choicesOf(b, a, WithdrawalTerm, game.rules);

    expect(rest).eql([]);
    expect(choice).instanceof(WithdrawalTerm);
    expect(choice.from()).equal(b);
  });

  it('can’t be given until the rule set says what it does', (): void => {
    const { a, b, game } = setUp(),
      deal = new Deal(a, b, new WithdrawalTerm(b, a));

    expect(checkDeal(deal, game.rules)!.reason).equal('invalid');

    game.rules.register(new TermCarriedOut(new Effect((): void => {})));

    expect(checkDeal(deal, game.rules)).null;
  });

  it('is known to a saved game', (): void => {
    expect(setUp().game.classes.get('WithdrawalTerm')).equal(WithdrawalTerm);
  });
});
