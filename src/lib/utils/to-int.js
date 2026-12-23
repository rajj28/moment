import absFloor from './abs-floor';

export default function toInt(argumentForCoercion) {
    var coercedNumber = +argumentForCoercion,
        value = 0;

    if (coercedNumber !== 0 && Number.isFinite(coercedNumber)) {
        value = absFloor(coercedNumber);
    }

    return value;
}
