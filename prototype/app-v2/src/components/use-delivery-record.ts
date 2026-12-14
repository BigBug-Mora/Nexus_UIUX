"use client";
import { useDemo } from "@/demo/provider";
import { reduce, type Action } from "@/demo/model";
export function useDeliveryRecord(id?: string) {
    const { state, act: dispatch } = useDemo();
    const delivery = state.deliveries.find(d => d.id === id);
    return {
        delivery,
        state: delivery ? reduce(state, { type: "select-delivery", id: delivery.id }) : state,
        act: (action: Action) => {
            if (!delivery) return;
            dispatch({ type: "select-delivery", id: delivery.id });
            dispatch(action);
        },
    };
}
