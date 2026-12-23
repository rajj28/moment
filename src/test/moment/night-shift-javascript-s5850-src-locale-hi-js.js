import { module, test } from '../qunit';
import moment from '../../moment';

module('night-shift javascript-s5850 src-locale-hi-js');

test('hi monthsParse anchors every alternative', function (assert) {
    var hi = moment.localeData('hi'),
        // 'फर' (February, second alternative) follows 'मार्च' (March);
        // only the start-anchored match should count.
        march = 'मार्चफर',
        // 'सित' (September, second alternative) follows 'अक्टू' (October).
        october = 'अक्टूसित';

    assert.equal(hi.monthsParse(march), 2, 'March is not February');
    assert.equal(hi.monthsParse(october), 9, 'October is not September');
    assert.equal(hi.monthsParse('फ़रवरी'), 1, 'February still parses');
});
