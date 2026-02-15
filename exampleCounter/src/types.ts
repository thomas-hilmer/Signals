export type EffectFunction = () => void;

export interface SignalType<T> {
  value: T;
  listeners: Set<EffectFunction>;
}