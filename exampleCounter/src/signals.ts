import type { EffectFunction, SignalType } from './types';

export default class Signal<T> implements SignalType<T> {
    value: T;
    listeners: Set<EffectFunction>;
    private static activeEffect: EffectFunction | undefined;

    constructor(initialValue: T) {
        this.value = initialValue;
        this.listeners = new Set();
    }

    static effect(handler: EffectFunction): void {
        Signal.activeEffect = handler;
        handler();
        Signal.activeEffect = undefined;
    }

    static derived<U>(handler: () => U): Signal<U> {
        const signal = new Signal(handler());
        Signal.effect(() => signal.set(handler()));
        return signal;
    }

    get(): T {
        if (Signal.activeEffect) {
            this.listeners.add(Signal.activeEffect);
        }
        return this.value;
    }

    set(newValue: T): void {
        this.value = newValue;
        this.listeners.forEach(effect => effect());
    }
}

