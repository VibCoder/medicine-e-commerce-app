(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/hooks/use-toast.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reducer",
    ()=>reducer,
    "toast",
    ()=>toast,
    "useToast",
    ()=>useToast
]);
// Inspired by react-hot-toast library
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;
const actionTypes = {
    ADD_TOAST: 'ADD_TOAST',
    UPDATE_TOAST: 'UPDATE_TOAST',
    DISMISS_TOAST: 'DISMISS_TOAST',
    REMOVE_TOAST: 'REMOVE_TOAST'
};
let count = 0;
function genId() {
    count = (count + 1) % Number.MAX_SAFE_INTEGER;
    return count.toString();
}
const toastTimeouts = new Map();
const addToRemoveQueue = (toastId)=>{
    if (toastTimeouts.has(toastId)) {
        return;
    }
    const timeout = setTimeout(()=>{
        toastTimeouts.delete(toastId);
        dispatch({
            type: 'REMOVE_TOAST',
            toastId: toastId
        });
    }, TOAST_REMOVE_DELAY);
    toastTimeouts.set(toastId, timeout);
};
const reducer = (state, action)=>{
    switch(action.type){
        case 'ADD_TOAST':
            return {
                ...state,
                toasts: [
                    action.toast,
                    ...state.toasts
                ].slice(0, TOAST_LIMIT)
            };
        case 'UPDATE_TOAST':
            return {
                ...state,
                toasts: state.toasts.map((t)=>t.id === action.toast.id ? {
                        ...t,
                        ...action.toast
                    } : t)
            };
        case 'DISMISS_TOAST':
            {
                const { toastId } = action;
                // ! Side effects ! - This could be extracted into a dismissToast() action,
                // but I'll keep it here for simplicity
                if (toastId) {
                    addToRemoveQueue(toastId);
                } else {
                    state.toasts.forEach((toast)=>{
                        addToRemoveQueue(toast.id);
                    });
                }
                return {
                    ...state,
                    toasts: state.toasts.map((t)=>t.id === toastId || toastId === undefined ? {
                            ...t,
                            open: false
                        } : t)
                };
            }
        case 'REMOVE_TOAST':
            if (action.toastId === undefined) {
                return {
                    ...state,
                    toasts: []
                };
            }
            return {
                ...state,
                toasts: state.toasts.filter((t)=>t.id !== action.toastId)
            };
    }
};
const listeners = [];
let memoryState = {
    toasts: []
};
function dispatch(action) {
    memoryState = reducer(memoryState, action);
    listeners.forEach((listener)=>{
        listener(memoryState);
    });
}
function toast({ ...props }) {
    const id = genId();
    const update = (props)=>dispatch({
            type: 'UPDATE_TOAST',
            toast: {
                ...props,
                id
            }
        });
    const dismiss = ()=>dispatch({
            type: 'DISMISS_TOAST',
            toastId: id
        });
    dispatch({
        type: 'ADD_TOAST',
        toast: {
            ...props,
            id,
            open: true,
            onOpenChange: (open)=>{
                if (!open) dismiss();
            }
        }
    });
    return {
        id: id,
        dismiss,
        update
    };
}
function useToast() {
    _s();
    const [state, setState] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](memoryState);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useToast.useEffect": ()=>{
            listeners.push(setState);
            return ({
                "useToast.useEffect": ()=>{
                    const index = listeners.indexOf(setState);
                    if (index > -1) {
                        listeners.splice(index, 1);
                    }
                }
            })["useToast.useEffect"];
        }
    }["useToast.useEffect"], [
        state
    ]);
    return {
        ...state,
        toast,
        dismiss: (toastId)=>dispatch({
                type: 'DISMISS_TOAST',
                toastId
            })
    };
}
_s(useToast, "SPWE98mLGnlsnNfIwu/IAKTSZtk=");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/toast.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toast",
    ()=>Toast,
    "ToastAction",
    ()=>ToastAction,
    "ToastClose",
    ()=>ToastClose,
    "ToastDescription",
    ()=>ToastDescription,
    "ToastProvider",
    ()=>ToastProvider,
    "ToastTitle",
    ()=>ToastTitle,
    "ToastViewport",
    ()=>ToastViewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
;
;
const ToastProvider = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"];
const ToastViewport = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 16,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c1 = ToastViewport;
ToastViewport.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"].displayName;
const toastVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])('group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full', {
    variants: {
        variant: {
            default: 'border bg-background text-foreground',
            destructive: 'destructive group border-destructive bg-destructive text-destructive-foreground'
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});
const Toast = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = ({ className, variant, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(toastVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
});
_c3 = Toast;
Toast.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const ToastAction = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 62,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c5 = ToastAction;
ToastAction.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"].displayName;
const ToastClose = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c6 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600', className),
        "toast-close": "",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/components/ui/toast.tsx",
            lineNumber: 86,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 77,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c7 = ToastClose;
ToastClose.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"].displayName;
const ToastTitle = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c8 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-sm font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 95,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c9 = ToastTitle;
ToastTitle.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"].displayName;
const ToastDescription = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c10 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-sm opacity-90', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 107,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c11 = ToastDescription;
ToastDescription.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "ToastViewport$React.forwardRef");
__turbopack_context__.k.register(_c1, "ToastViewport");
__turbopack_context__.k.register(_c2, "Toast$React.forwardRef");
__turbopack_context__.k.register(_c3, "Toast");
__turbopack_context__.k.register(_c4, "ToastAction$React.forwardRef");
__turbopack_context__.k.register(_c5, "ToastAction");
__turbopack_context__.k.register(_c6, "ToastClose$React.forwardRef");
__turbopack_context__.k.register(_c7, "ToastClose");
__turbopack_context__.k.register(_c8, "ToastTitle$React.forwardRef");
__turbopack_context__.k.register(_c9, "ToastTitle");
__turbopack_context__.k.register(_c10, "ToastDescription$React.forwardRef");
__turbopack_context__.k.register(_c11, "ToastDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/toaster.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>Toaster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/toast.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function Toaster() {
    _s();
    const { toasts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastProvider"], {
        children: [
            toasts.map(function({ id, title, description, action, ...props }) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toast"], {
                    ...props,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-1",
                            children: [
                                title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastTitle"], {
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/components/ui/toaster.tsx",
                                    lineNumber: 22,
                                    columnNumber: 25
                                }, this),
                                description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastDescription"], {
                                    children: description
                                }, void 0, false, {
                                    fileName: "[project]/components/ui/toaster.tsx",
                                    lineNumber: 24,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ui/toaster.tsx",
                            lineNumber: 21,
                            columnNumber: 13
                        }, this),
                        action,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastClose"], {}, void 0, false, {
                            fileName: "[project]/components/ui/toaster.tsx",
                            lineNumber: 28,
                            columnNumber: 13
                        }, this)
                    ]
                }, id, true, {
                    fileName: "[project]/components/ui/toaster.tsx",
                    lineNumber: 20,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastViewport"], {}, void 0, false, {
                fileName: "[project]/components/ui/toaster.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/toaster.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(Toaster, "1YTCnXrq2qRowe0H/LBWLjtXoYc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = Toaster;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/cart-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartProvider",
    ()=>CartProvider,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function CartProvider({ children }) {
    _s();
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const addItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[addItem]": (product, quantity = 1)=>{
            setItems({
                "CartProvider.useCallback[addItem]": (prev)=>{
                    const existingItem = prev.find({
                        "CartProvider.useCallback[addItem].existingItem": (item)=>item.product.id === product.id
                    }["CartProvider.useCallback[addItem].existingItem"]);
                    if (existingItem) {
                        return prev.map({
                            "CartProvider.useCallback[addItem]": (item)=>item.product.id === product.id ? {
                                    ...item,
                                    quantity: item.quantity + quantity
                                } : item
                        }["CartProvider.useCallback[addItem]"]);
                    }
                    return [
                        ...prev,
                        {
                            product,
                            quantity
                        }
                    ];
                }
            }["CartProvider.useCallback[addItem]"]);
        }
    }["CartProvider.useCallback[addItem]"], []);
    const removeItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[removeItem]": (productId)=>{
            setItems({
                "CartProvider.useCallback[removeItem]": (prev)=>prev.filter({
                        "CartProvider.useCallback[removeItem]": (item)=>item.product.id !== productId
                    }["CartProvider.useCallback[removeItem]"])
            }["CartProvider.useCallback[removeItem]"]);
        }
    }["CartProvider.useCallback[removeItem]"], []);
    const updateQuantity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[updateQuantity]": (productId, quantity)=>{
            if (quantity < 1) {
                removeItem(productId);
                return;
            }
            setItems({
                "CartProvider.useCallback[updateQuantity]": (prev)=>prev.map({
                        "CartProvider.useCallback[updateQuantity]": (item)=>item.product.id === productId ? {
                                ...item,
                                quantity
                            } : item
                    }["CartProvider.useCallback[updateQuantity]"])
            }["CartProvider.useCallback[updateQuantity]"]);
        }
    }["CartProvider.useCallback[updateQuantity]"], [
        removeItem
    ]);
    const clearCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[clearCart]": ()=>{
            setItems([]);
        }
    }["CartProvider.useCallback[clearCart]"], []);
    const totalItems = items.reduce((sum, item)=>sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item)=>sum + item.product.price * item.quantity, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: {
            items,
            addItem,
            removeItem,
            updateQuantity,
            clearCart,
            totalItems,
            totalPrice,
            isOpen,
            setIsOpen
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/cart-context.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
_s(CartProvider, "LNCaMQtY2K3VWAoS2Pc8uBZd84k=");
_c = CartProvider;
function useCart() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
_s1(useCart, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "CartProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/auth-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const mockUsers = [
    {
        email: "admin@medcare.com",
        password: "admin123",
        user: {
            id: "admin-1",
            email: "admin@medcare.com",
            name: "Admin User",
            role: "admin",
            permissions: [
                "all"
            ],
            createdAt: "2024-01-01",
            status: "active"
        }
    },
    {
        email: "customer@example.com",
        password: "customer123",
        user: {
            id: "user-1",
            email: "customer@example.com",
            name: "John Doe",
            role: "customer",
            phone: "+1 234 567 8900",
            address: {
                street: "123 Main Street",
                city: "New York",
                state: "NY",
                zipCode: "10001",
                country: "USA",
                coordinates: {
                    lat: 40.7128,
                    lng: -74.006
                }
            },
            createdAt: "2024-06-15",
            status: "active"
        }
    },
    {
        email: "vendor@medcare.com",
        password: "vendor123",
        user: {
            id: "vendor-1",
            email: "vendor@medcare.com",
            name: "MedPlus Pharmacy",
            role: "vendor",
            phone: "+1 234 567 8901",
            shopName: "MedPlus Pharmacy",
            shopAddress: "456 Health Street, New York, NY 10002",
            shopLicense: "PHM-2024-001234",
            isVerified: true,
            permissions: [
                "manage_products",
                "manage_orders",
                "view_reports"
            ],
            createdAt: "2024-03-01",
            status: "active"
        }
    },
    {
        email: "rider@medcare.com",
        password: "rider123",
        user: {
            id: "rider-1",
            email: "rider@medcare.com",
            name: "Mike Johnson",
            role: "rider",
            phone: "+1 234 567 8902",
            vehicleType: "Motorcycle",
            vehicleNumber: "NYC-1234",
            isOnline: true,
            currentLocation: {
                lat: 40.7128,
                lng: -74.006
            },
            permissions: [
                "view_deliveries",
                "update_delivery_status"
            ],
            createdAt: "2024-04-15",
            status: "active"
        }
    }
];
function AuthProvider({ children }) {
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[login]": async (email, password)=>{
            setIsLoading(true);
            await new Promise({
                "AuthProvider.useCallback[login]": (resolve)=>setTimeout(resolve, 1000)
            }["AuthProvider.useCallback[login]"]);
            const found = mockUsers.find({
                "AuthProvider.useCallback[login].found": (u)=>u.email === email && u.password === password
            }["AuthProvider.useCallback[login].found"]);
            if (found) {
                setUser(found.user);
                setIsLoading(false);
                return true;
            }
            setIsLoading(false);
            return false;
        }
    }["AuthProvider.useCallback[login]"], []);
    const register = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[register]": async (email, password, name, role = "customer")=>{
            setIsLoading(true);
            await new Promise({
                "AuthProvider.useCallback[register]": (resolve)=>setTimeout(resolve, 1000)
            }["AuthProvider.useCallback[register]"]);
            const newUser = {
                id: `user-${Date.now()}`,
                email,
                name,
                role,
                createdAt: new Date().toISOString(),
                status: "active"
            };
            setUser(newUser);
            setIsLoading(false);
            return true;
        }
    }["AuthProvider.useCallback[register]"], []);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[logout]": ()=>{
            setUser(null);
        }
    }["AuthProvider.useCallback[logout]"], []);
    const updateProfile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[updateProfile]": async (data)=>{
            setIsLoading(true);
            await new Promise({
                "AuthProvider.useCallback[updateProfile]": (resolve)=>setTimeout(resolve, 500)
            }["AuthProvider.useCallback[updateProfile]"]);
            if (user) {
                setUser({
                    ...user,
                    ...data
                });
            }
            setIsLoading(false);
            return true;
        }
    }["AuthProvider.useCallback[updateProfile]"], [
        user
    ]);
    const hasPermission = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[hasPermission]": (permission)=>{
            if (!user) return false;
            if (user.role === "admin") return true;
            return user.permissions?.includes(permission) || user.permissions?.includes("all") || false;
        }
    }["AuthProvider.useCallback[hasPermission]"], [
        user
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            isLoading,
            login,
            register,
            logout,
            updateProfile,
            hasPermission
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/auth-context.tsx",
        lineNumber: 191,
        columnNumber: 5
    }, this);
}
_s(AuthProvider, "PezcxcHrzGYjJTvJGpYfJOSx58Q=");
_c = AuthProvider;
function useAuth() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/order-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OrderProvider",
    ()=>OrderProvider,
    "useOrders",
    ()=>useOrders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const OrderContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function OrderProvider({ children }) {
    _s();
    const [orders, setOrders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentOrder, setCurrentOrder] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const createOrder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "OrderProvider.useCallback[createOrder]": async (items, shippingAddress, paymentMethod, subtotal)=>{
            // Simulate API call
            await new Promise({
                "OrderProvider.useCallback[createOrder]": (resolve)=>setTimeout(resolve, 1500)
            }["OrderProvider.useCallback[createOrder]"]);
            const shipping = subtotal >= 50 ? 0 : 5.99;
            const tax = subtotal * 0.08 // 8% tax
            ;
            const total = subtotal + shipping + tax;
            const newOrder = {
                id: `ORD-${Date.now()}`,
                items,
                shippingAddress,
                paymentMethod,
                subtotal,
                shipping,
                tax,
                total,
                status: "processing",
                createdAt: new Date().toISOString(),
                estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
                trackingNumber: `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}`
            };
            setOrders({
                "OrderProvider.useCallback[createOrder]": (prev)=>[
                        newOrder,
                        ...prev
                    ]
            }["OrderProvider.useCallback[createOrder]"]);
            setCurrentOrder(newOrder);
            return newOrder;
        }
    }["OrderProvider.useCallback[createOrder]"], []);
    const getOrderById = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "OrderProvider.useCallback[getOrderById]": (id)=>{
            return orders.find({
                "OrderProvider.useCallback[getOrderById]": (order)=>order.id === id
            }["OrderProvider.useCallback[getOrderById]"]);
        }
    }["OrderProvider.useCallback[getOrderById]"], [
        orders
    ]);
    const cancelOrder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "OrderProvider.useCallback[cancelOrder]": async (id)=>{
            await new Promise({
                "OrderProvider.useCallback[cancelOrder]": (resolve)=>setTimeout(resolve, 500)
            }["OrderProvider.useCallback[cancelOrder]"]);
            setOrders({
                "OrderProvider.useCallback[cancelOrder]": (prev)=>prev.map({
                        "OrderProvider.useCallback[cancelOrder]": (order)=>order.id === id ? {
                                ...order,
                                status: "cancelled"
                            } : order
                    }["OrderProvider.useCallback[cancelOrder]"])
            }["OrderProvider.useCallback[cancelOrder]"]);
            return true;
        }
    }["OrderProvider.useCallback[cancelOrder]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(OrderContext.Provider, {
        value: {
            orders,
            currentOrder,
            createOrder,
            getOrderById,
            cancelOrder
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/order-context.tsx",
        lineNumber: 98,
        columnNumber: 5
    }, this);
}
_s(OrderProvider, "AQs3kxpk+/6DcrrhX0AFCsKpW9M=");
_c = OrderProvider;
function useOrders() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(OrderContext);
    if (context === undefined) {
        throw new Error("useOrders must be used within an OrderProvider");
    }
    return context;
}
_s1(useOrders, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "OrderProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/wishlist-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WishlistProvider",
    ()=>WishlistProvider,
    "useWishlist",
    ()=>useWishlist
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const WishlistContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function WishlistProvider({ children }) {
    _s();
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const addItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WishlistProvider.useCallback[addItem]": (product)=>{
            setItems({
                "WishlistProvider.useCallback[addItem]": (prev)=>{
                    if (prev.find({
                        "WishlistProvider.useCallback[addItem]": (item)=>item.id === product.id
                    }["WishlistProvider.useCallback[addItem]"])) {
                        return prev;
                    }
                    return [
                        ...prev,
                        product
                    ];
                }
            }["WishlistProvider.useCallback[addItem]"]);
        }
    }["WishlistProvider.useCallback[addItem]"], []);
    const removeItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WishlistProvider.useCallback[removeItem]": (productId)=>{
            setItems({
                "WishlistProvider.useCallback[removeItem]": (prev)=>prev.filter({
                        "WishlistProvider.useCallback[removeItem]": (item)=>item.id !== productId
                    }["WishlistProvider.useCallback[removeItem]"])
            }["WishlistProvider.useCallback[removeItem]"]);
        }
    }["WishlistProvider.useCallback[removeItem]"], []);
    const isInWishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WishlistProvider.useCallback[isInWishlist]": (productId)=>{
            return items.some({
                "WishlistProvider.useCallback[isInWishlist]": (item)=>item.id === productId
            }["WishlistProvider.useCallback[isInWishlist]"]);
        }
    }["WishlistProvider.useCallback[isInWishlist]"], [
        items
    ]);
    const clearWishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WishlistProvider.useCallback[clearWishlist]": ()=>{
            setItems([]);
        }
    }["WishlistProvider.useCallback[clearWishlist]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WishlistContext.Provider, {
        value: {
            items,
            addItem,
            removeItem,
            isInWishlist,
            clearWishlist
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/wishlist-context.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_s(WishlistProvider, "+opdSXAGmn5UrSzwwjwGQ6oZWLY=");
_c = WishlistProvider;
function useWishlist() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(WishlistContext);
    if (context === undefined) {
        throw new Error("useWishlist must be used within a WishlistProvider");
    }
    return context;
}
_s1(useWishlist, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "WishlistProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/vendor-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VendorProvider",
    ()=>VendorProvider,
    "useVendor",
    ()=>useVendor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const VendorContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
// Mock data
const initialVendors = [
    {
        id: "vendor-1",
        name: "MedPlus Pharmacy",
        email: "vendor@medcare.com",
        phone: "+1 234 567 8901",
        shopName: "MedPlus Pharmacy",
        shopAddress: "456 Health Street, New York, NY 10002",
        shopLicense: "PHM-2024-001234",
        isVerified: true,
        rating: 4.8,
        totalOrders: 1250,
        revenue: 125000,
        status: "active",
        createdAt: "2024-03-01",
        coordinates: {
            lat: 40.7128,
            lng: -74.006
        }
    },
    {
        id: "vendor-2",
        name: "HealthFirst Store",
        email: "healthfirst@medcare.com",
        phone: "+1 234 567 8903",
        shopName: "HealthFirst Store",
        shopAddress: "789 Wellness Ave, New York, NY 10003",
        shopLicense: "PHM-2024-001235",
        isVerified: true,
        rating: 4.6,
        totalOrders: 890,
        revenue: 89000,
        status: "active",
        createdAt: "2024-04-15",
        coordinates: {
            lat: 40.7282,
            lng: -73.9942
        }
    }
];
const initialVendorOrders = [
    {
        id: "vord-1",
        orderId: "ORD-1001",
        customerId: "user-1",
        customerName: "John Doe",
        customerPhone: "+1 234 567 8900",
        customerAddress: "123 Main Street, New York, NY 10001",
        items: [
            {
                productId: "1",
                productName: "Paracetamol 500mg",
                quantity: 2,
                price: 4.99
            },
            {
                productId: "2",
                productName: "Vitamin D3 1000IU",
                quantity: 1,
                price: 12.99
            }
        ],
        total: 22.97,
        status: "pending",
        deliveryType: "standard",
        createdAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString()
    },
    {
        id: "vord-2",
        orderId: "ORD-1002",
        customerId: "user-2",
        customerName: "Jane Smith",
        customerPhone: "+1 234 567 8904",
        customerAddress: "456 Oak Avenue, New York, NY 10002",
        items: [
            {
                productId: "6",
                productName: "Ibuprofen 400mg",
                quantity: 1,
                price: 6.99
            }
        ],
        total: 6.99,
        status: "confirmed",
        deliveryType: "fast",
        riderId: "rider-1",
        riderName: "Mike Johnson",
        createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        estimatedDelivery: new Date(Date.now() + 20 * 60 * 1000).toISOString()
    },
    {
        id: "vord-3",
        orderId: "ORD-1003",
        customerId: "user-3",
        customerName: "Robert Wilson",
        customerPhone: "+1 234 567 8905",
        customerAddress: "789 Pine Road, New York, NY 10003",
        items: [
            {
                productId: "11",
                productName: "First Aid Kit Essential",
                quantity: 1,
                price: 24.99
            }
        ],
        total: 24.99,
        status: "preparing",
        deliveryType: "emergency",
        riderId: "rider-2",
        riderName: "Sarah Davis",
        createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        estimatedDelivery: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
        notes: "EMERGENCY - Deliver ASAP"
    }
];
function VendorProvider({ children }) {
    _s();
    const [vendors, setVendors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialVendors);
    const [vendorProducts, setVendorProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [vendorOrders, setVendorOrders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialVendorOrders);
    const addVendor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VendorProvider.useCallback[addVendor]": async (vendorData)=>{
            await new Promise({
                "VendorProvider.useCallback[addVendor]": (resolve)=>setTimeout(resolve, 500)
            }["VendorProvider.useCallback[addVendor]"]);
            const newVendor = {
                ...vendorData,
                id: `vendor-${Date.now()}`,
                createdAt: new Date().toISOString()
            };
            setVendors({
                "VendorProvider.useCallback[addVendor]": (prev)=>[
                        ...prev,
                        newVendor
                    ]
            }["VendorProvider.useCallback[addVendor]"]);
            return newVendor;
        }
    }["VendorProvider.useCallback[addVendor]"], []);
    const updateVendor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VendorProvider.useCallback[updateVendor]": async (id, data)=>{
            await new Promise({
                "VendorProvider.useCallback[updateVendor]": (resolve)=>setTimeout(resolve, 500)
            }["VendorProvider.useCallback[updateVendor]"]);
            setVendors({
                "VendorProvider.useCallback[updateVendor]": (prev)=>prev.map({
                        "VendorProvider.useCallback[updateVendor]": (v)=>v.id === id ? {
                                ...v,
                                ...data
                            } : v
                    }["VendorProvider.useCallback[updateVendor]"])
            }["VendorProvider.useCallback[updateVendor]"]);
            return true;
        }
    }["VendorProvider.useCallback[updateVendor]"], []);
    const deleteVendor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VendorProvider.useCallback[deleteVendor]": async (id)=>{
            await new Promise({
                "VendorProvider.useCallback[deleteVendor]": (resolve)=>setTimeout(resolve, 500)
            }["VendorProvider.useCallback[deleteVendor]"]);
            setVendors({
                "VendorProvider.useCallback[deleteVendor]": (prev)=>prev.filter({
                        "VendorProvider.useCallback[deleteVendor]": (v)=>v.id !== id
                    }["VendorProvider.useCallback[deleteVendor]"])
            }["VendorProvider.useCallback[deleteVendor]"]);
            return true;
        }
    }["VendorProvider.useCallback[deleteVendor]"], []);
    const addVendorProduct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VendorProvider.useCallback[addVendorProduct]": async (product)=>{
            await new Promise({
                "VendorProvider.useCallback[addVendorProduct]": (resolve)=>setTimeout(resolve, 500)
            }["VendorProvider.useCallback[addVendorProduct]"]);
            const newProduct = {
                ...product,
                lastUpdated: new Date().toISOString()
            };
            setVendorProducts({
                "VendorProvider.useCallback[addVendorProduct]": (prev)=>[
                        ...prev,
                        newProduct
                    ]
            }["VendorProvider.useCallback[addVendorProduct]"]);
            return newProduct;
        }
    }["VendorProvider.useCallback[addVendorProduct]"], []);
    const updateVendorProduct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VendorProvider.useCallback[updateVendorProduct]": async (productId, data)=>{
            await new Promise({
                "VendorProvider.useCallback[updateVendorProduct]": (resolve)=>setTimeout(resolve, 500)
            }["VendorProvider.useCallback[updateVendorProduct]"]);
            setVendorProducts({
                "VendorProvider.useCallback[updateVendorProduct]": (prev)=>prev.map({
                        "VendorProvider.useCallback[updateVendorProduct]": (p)=>p.id === productId ? {
                                ...p,
                                ...data,
                                lastUpdated: new Date().toISOString()
                            } : p
                    }["VendorProvider.useCallback[updateVendorProduct]"])
            }["VendorProvider.useCallback[updateVendorProduct]"]);
            return true;
        }
    }["VendorProvider.useCallback[updateVendorProduct]"], []);
    const deleteVendorProduct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VendorProvider.useCallback[deleteVendorProduct]": async (productId)=>{
            await new Promise({
                "VendorProvider.useCallback[deleteVendorProduct]": (resolve)=>setTimeout(resolve, 500)
            }["VendorProvider.useCallback[deleteVendorProduct]"]);
            setVendorProducts({
                "VendorProvider.useCallback[deleteVendorProduct]": (prev)=>prev.filter({
                        "VendorProvider.useCallback[deleteVendorProduct]": (p)=>p.id !== productId
                    }["VendorProvider.useCallback[deleteVendorProduct]"])
            }["VendorProvider.useCallback[deleteVendorProduct]"]);
            return true;
        }
    }["VendorProvider.useCallback[deleteVendorProduct]"], []);
    const updateOrderStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VendorProvider.useCallback[updateOrderStatus]": async (orderId, status)=>{
            await new Promise({
                "VendorProvider.useCallback[updateOrderStatus]": (resolve)=>setTimeout(resolve, 500)
            }["VendorProvider.useCallback[updateOrderStatus]"]);
            setVendorOrders({
                "VendorProvider.useCallback[updateOrderStatus]": (prev)=>prev.map({
                        "VendorProvider.useCallback[updateOrderStatus]": (o)=>o.id === orderId ? {
                                ...o,
                                status
                            } : o
                    }["VendorProvider.useCallback[updateOrderStatus]"])
            }["VendorProvider.useCallback[updateOrderStatus]"]);
            return true;
        }
    }["VendorProvider.useCallback[updateOrderStatus]"], []);
    const getVendorOrders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VendorProvider.useCallback[getVendorOrders]": (vendorId)=>{
            return vendorOrders;
        }
    }["VendorProvider.useCallback[getVendorOrders]"], [
        vendorOrders
    ]);
    const getVendorProducts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VendorProvider.useCallback[getVendorProducts]": (vendorId)=>{
            return vendorProducts.filter({
                "VendorProvider.useCallback[getVendorProducts]": (p)=>p.vendorId === vendorId
            }["VendorProvider.useCallback[getVendorProducts]"]);
        }
    }["VendorProvider.useCallback[getVendorProducts]"], [
        vendorProducts
    ]);
    const assignRiderToOrder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VendorProvider.useCallback[assignRiderToOrder]": async (orderId, riderId, riderName)=>{
            await new Promise({
                "VendorProvider.useCallback[assignRiderToOrder]": (resolve)=>setTimeout(resolve, 500)
            }["VendorProvider.useCallback[assignRiderToOrder]"]);
            setVendorOrders({
                "VendorProvider.useCallback[assignRiderToOrder]": (prev)=>prev.map({
                        "VendorProvider.useCallback[assignRiderToOrder]": (o)=>o.id === orderId ? {
                                ...o,
                                riderId,
                                riderName
                            } : o
                    }["VendorProvider.useCallback[assignRiderToOrder]"])
            }["VendorProvider.useCallback[assignRiderToOrder]"]);
            return true;
        }
    }["VendorProvider.useCallback[assignRiderToOrder]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(VendorContext.Provider, {
        value: {
            vendors,
            vendorProducts,
            vendorOrders,
            addVendor,
            updateVendor,
            deleteVendor,
            addVendorProduct,
            updateVendorProduct,
            deleteVendorProduct,
            updateOrderStatus,
            getVendorOrders,
            getVendorProducts,
            assignRiderToOrder
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/vendor-context.tsx",
        lineNumber: 235,
        columnNumber: 5
    }, this);
}
_s(VendorProvider, "avBMnTEfqkGTtDGBUW9Z2/KzEV4=");
_c = VendorProvider;
function useVendor() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(VendorContext);
    if (context === undefined) {
        throw new Error("useVendor must be used within a VendorProvider");
    }
    return context;
}
_s1(useVendor, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "VendorProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/rider-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RiderProvider",
    ()=>RiderProvider,
    "useRider",
    ()=>useRider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const RiderContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const initialRiders = [
    {
        id: "rider-1",
        name: "Mike Johnson",
        email: "rider@medcare.com",
        phone: "+1 234 567 8902",
        vehicleType: "Motorcycle",
        vehicleNumber: "NYC-1234",
        isOnline: true,
        isAvailable: true,
        currentLocation: {
            lat: 40.7128,
            lng: -74.006
        },
        rating: 4.9,
        totalDeliveries: 458,
        earnings: 12500,
        status: "active",
        createdAt: "2024-04-15"
    },
    {
        id: "rider-2",
        name: "Sarah Davis",
        email: "sarah@medcare.com",
        phone: "+1 234 567 8906",
        vehicleType: "Scooter",
        vehicleNumber: "NYC-5678",
        isOnline: true,
        isAvailable: false,
        currentLocation: {
            lat: 40.7282,
            lng: -73.9942
        },
        rating: 4.7,
        totalDeliveries: 312,
        earnings: 8900,
        status: "active",
        createdAt: "2024-05-01"
    },
    {
        id: "rider-3",
        name: "James Brown",
        email: "james@medcare.com",
        phone: "+1 234 567 8907",
        vehicleType: "Bicycle",
        vehicleNumber: "BK-9012",
        isOnline: false,
        isAvailable: false,
        currentLocation: {
            lat: 40.7589,
            lng: -73.9851
        },
        rating: 4.5,
        totalDeliveries: 189,
        earnings: 5200,
        status: "active",
        createdAt: "2024-06-01"
    }
];
const initialDeliveries = [
    {
        id: "del-1",
        orderId: "ORD-1001",
        vendorId: "vendor-1",
        vendorName: "MedPlus Pharmacy",
        vendorAddress: "456 Health Street, New York, NY 10002",
        vendorPhone: "+1 234 567 8901",
        customerId: "user-1",
        customerName: "John Doe",
        customerAddress: "123 Main Street, New York, NY 10001",
        customerPhone: "+1 234 567 8900",
        items: [
            {
                productName: "Paracetamol 500mg",
                quantity: 2
            },
            {
                productName: "Vitamin D3 1000IU",
                quantity: 1
            }
        ],
        total: 22.97,
        deliveryFee: 0,
        status: "pending",
        deliveryType: "standard",
        estimatedDelivery: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
        distance: 1.2
    },
    {
        id: "del-2",
        orderId: "ORD-1002",
        vendorId: "vendor-1",
        vendorName: "MedPlus Pharmacy",
        vendorAddress: "456 Health Street, New York, NY 10002",
        vendorPhone: "+1 234 567 8901",
        customerId: "user-2",
        customerName: "Jane Smith",
        customerAddress: "456 Oak Avenue, New York, NY 10002",
        customerPhone: "+1 234 567 8904",
        items: [
            {
                productName: "Ibuprofen 400mg",
                quantity: 1
            }
        ],
        total: 6.99,
        deliveryFee: 0,
        status: "accepted",
        deliveryType: "fast",
        riderId: "rider-1",
        assignedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        estimatedDelivery: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
        distance: 0.8
    },
    {
        id: "del-3",
        orderId: "ORD-1003",
        vendorId: "vendor-2",
        vendorName: "HealthFirst Store",
        vendorAddress: "789 Wellness Ave, New York, NY 10003",
        vendorPhone: "+1 234 567 8903",
        customerId: "user-3",
        customerName: "Robert Wilson",
        customerAddress: "789 Pine Road, New York, NY 10003",
        customerPhone: "+1 234 567 8905",
        items: [
            {
                productName: "First Aid Kit Essential",
                quantity: 1
            }
        ],
        total: 24.99,
        deliveryFee: 4.99,
        status: "in_transit",
        deliveryType: "emergency",
        riderId: "rider-2",
        assignedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        pickedUpAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        estimatedDelivery: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
        distance: 0.5,
        notes: "EMERGENCY - Deliver ASAP"
    }
];
function RiderProvider({ children }) {
    _s();
    const [riders, setRiders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialRiders);
    const [deliveries, setDeliveries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialDeliveries);
    const addRider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[addRider]": async (riderData)=>{
            await new Promise({
                "RiderProvider.useCallback[addRider]": (resolve)=>setTimeout(resolve, 500)
            }["RiderProvider.useCallback[addRider]"]);
            const newRider = {
                ...riderData,
                id: `rider-${Date.now()}`,
                createdAt: new Date().toISOString()
            };
            setRiders({
                "RiderProvider.useCallback[addRider]": (prev)=>[
                        ...prev,
                        newRider
                    ]
            }["RiderProvider.useCallback[addRider]"]);
            return newRider;
        }
    }["RiderProvider.useCallback[addRider]"], []);
    const updateRider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[updateRider]": async (id, data)=>{
            await new Promise({
                "RiderProvider.useCallback[updateRider]": (resolve)=>setTimeout(resolve, 500)
            }["RiderProvider.useCallback[updateRider]"]);
            setRiders({
                "RiderProvider.useCallback[updateRider]": (prev)=>prev.map({
                        "RiderProvider.useCallback[updateRider]": (r)=>r.id === id ? {
                                ...r,
                                ...data
                            } : r
                    }["RiderProvider.useCallback[updateRider]"])
            }["RiderProvider.useCallback[updateRider]"]);
            return true;
        }
    }["RiderProvider.useCallback[updateRider]"], []);
    const deleteRider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[deleteRider]": async (id)=>{
            await new Promise({
                "RiderProvider.useCallback[deleteRider]": (resolve)=>setTimeout(resolve, 500)
            }["RiderProvider.useCallback[deleteRider]"]);
            setRiders({
                "RiderProvider.useCallback[deleteRider]": (prev)=>prev.filter({
                        "RiderProvider.useCallback[deleteRider]": (r)=>r.id !== id
                    }["RiderProvider.useCallback[deleteRider]"])
            }["RiderProvider.useCallback[deleteRider]"]);
            return true;
        }
    }["RiderProvider.useCallback[deleteRider]"], []);
    const toggleRiderOnline = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[toggleRiderOnline]": async (id)=>{
            await new Promise({
                "RiderProvider.useCallback[toggleRiderOnline]": (resolve)=>setTimeout(resolve, 300)
            }["RiderProvider.useCallback[toggleRiderOnline]"]);
            setRiders({
                "RiderProvider.useCallback[toggleRiderOnline]": (prev)=>prev.map({
                        "RiderProvider.useCallback[toggleRiderOnline]": (r)=>r.id === id ? {
                                ...r,
                                isOnline: !r.isOnline,
                                isAvailable: !r.isOnline ? r.isAvailable : false
                            } : r
                    }["RiderProvider.useCallback[toggleRiderOnline]"])
            }["RiderProvider.useCallback[toggleRiderOnline]"]);
            return true;
        }
    }["RiderProvider.useCallback[toggleRiderOnline]"], []);
    const updateRiderLocation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[updateRiderLocation]": async (id, location)=>{
            setRiders({
                "RiderProvider.useCallback[updateRiderLocation]": (prev)=>prev.map({
                        "RiderProvider.useCallback[updateRiderLocation]": (r)=>r.id === id ? {
                                ...r,
                                currentLocation: location
                            } : r
                    }["RiderProvider.useCallback[updateRiderLocation]"])
            }["RiderProvider.useCallback[updateRiderLocation]"]);
            return true;
        }
    }["RiderProvider.useCallback[updateRiderLocation]"], []);
    const acceptDelivery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[acceptDelivery]": async (deliveryId, riderId)=>{
            await new Promise({
                "RiderProvider.useCallback[acceptDelivery]": (resolve)=>setTimeout(resolve, 500)
            }["RiderProvider.useCallback[acceptDelivery]"]);
            setDeliveries({
                "RiderProvider.useCallback[acceptDelivery]": (prev)=>prev.map({
                        "RiderProvider.useCallback[acceptDelivery]": (d)=>d.id === deliveryId ? {
                                ...d,
                                riderId,
                                status: "accepted",
                                assignedAt: new Date().toISOString()
                            } : d
                    }["RiderProvider.useCallback[acceptDelivery]"])
            }["RiderProvider.useCallback[acceptDelivery]"]);
            setRiders({
                "RiderProvider.useCallback[acceptDelivery]": (prev)=>prev.map({
                        "RiderProvider.useCallback[acceptDelivery]": (r)=>r.id === riderId ? {
                                ...r,
                                isAvailable: false
                            } : r
                    }["RiderProvider.useCallback[acceptDelivery]"])
            }["RiderProvider.useCallback[acceptDelivery]"]);
            return true;
        }
    }["RiderProvider.useCallback[acceptDelivery]"], []);
    const rejectDelivery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[rejectDelivery]": async (deliveryId, riderId)=>{
            await new Promise({
                "RiderProvider.useCallback[rejectDelivery]": (resolve)=>setTimeout(resolve, 500)
            }["RiderProvider.useCallback[rejectDelivery]"]);
            return true;
        }
    }["RiderProvider.useCallback[rejectDelivery]"], []);
    const updateDeliveryStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[updateDeliveryStatus]": async (deliveryId, status)=>{
            await new Promise({
                "RiderProvider.useCallback[updateDeliveryStatus]": (resolve)=>setTimeout(resolve, 500)
            }["RiderProvider.useCallback[updateDeliveryStatus]"]);
            setDeliveries({
                "RiderProvider.useCallback[updateDeliveryStatus]": (prev)=>prev.map({
                        "RiderProvider.useCallback[updateDeliveryStatus]": (d)=>{
                            if (d.id !== deliveryId) return d;
                            const updates = {
                                status
                            };
                            if (status === "picked_up") updates.pickedUpAt = new Date().toISOString();
                            if (status === "delivered") updates.deliveredAt = new Date().toISOString();
                            return {
                                ...d,
                                ...updates
                            };
                        }
                    }["RiderProvider.useCallback[updateDeliveryStatus]"])
            }["RiderProvider.useCallback[updateDeliveryStatus]"]);
            return true;
        }
    }["RiderProvider.useCallback[updateDeliveryStatus]"], []);
    const completeDelivery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[completeDelivery]": async (deliveryId, proof)=>{
            await new Promise({
                "RiderProvider.useCallback[completeDelivery]": (resolve)=>setTimeout(resolve, 500)
            }["RiderProvider.useCallback[completeDelivery]"]);
            setDeliveries({
                "RiderProvider.useCallback[completeDelivery]": (prev)=>prev.map({
                        "RiderProvider.useCallback[completeDelivery]": (d)=>d.id === deliveryId ? {
                                ...d,
                                status: "delivered",
                                deliveredAt: new Date().toISOString(),
                                deliveryProof: proof
                            } : d
                    }["RiderProvider.useCallback[completeDelivery]"])
            }["RiderProvider.useCallback[completeDelivery]"]);
            const delivery = deliveries.find({
                "RiderProvider.useCallback[completeDelivery].delivery": (d)=>d.id === deliveryId
            }["RiderProvider.useCallback[completeDelivery].delivery"]);
            if (delivery?.riderId) {
                setRiders({
                    "RiderProvider.useCallback[completeDelivery]": (prev)=>prev.map({
                            "RiderProvider.useCallback[completeDelivery]": (r)=>r.id === delivery.riderId ? {
                                    ...r,
                                    isAvailable: true,
                                    totalDeliveries: r.totalDeliveries + 1
                                } : r
                        }["RiderProvider.useCallback[completeDelivery]"])
                }["RiderProvider.useCallback[completeDelivery]"]);
            }
            return true;
        }
    }["RiderProvider.useCallback[completeDelivery]"], [
        deliveries
    ]);
    const getRiderDeliveries = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[getRiderDeliveries]": (riderId)=>{
            return deliveries.filter({
                "RiderProvider.useCallback[getRiderDeliveries]": (d)=>d.riderId === riderId
            }["RiderProvider.useCallback[getRiderDeliveries]"]);
        }
    }["RiderProvider.useCallback[getRiderDeliveries]"], [
        deliveries
    ]);
    const getAvailableDeliveries = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "RiderProvider.useCallback[getAvailableDeliveries]": ()=>{
            return deliveries.filter({
                "RiderProvider.useCallback[getAvailableDeliveries]": (d)=>d.status === "pending" && !d.riderId
            }["RiderProvider.useCallback[getAvailableDeliveries]"]);
        }
    }["RiderProvider.useCallback[getAvailableDeliveries]"], [
        deliveries
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RiderContext.Provider, {
        value: {
            riders,
            deliveries,
            addRider,
            updateRider,
            deleteRider,
            toggleRiderOnline,
            updateRiderLocation,
            acceptDelivery,
            rejectDelivery,
            updateDeliveryStatus,
            completeDelivery,
            getRiderDeliveries,
            getAvailableDeliveries
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/rider-context.tsx",
        lineNumber: 296,
        columnNumber: 5
    }, this);
}
_s(RiderProvider, "KKbZnYUJ9wyvzc4okVVtU1qfoB4=");
_c = RiderProvider;
function useRider() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(RiderContext);
    if (context === undefined) {
        throw new Error("useRider must be used within a RiderProvider");
    }
    return context;
}
_s1(useRider, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "RiderProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/notification-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NotificationProvider",
    ()=>NotificationProvider,
    "useNotifications",
    ()=>useNotifications
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const NotificationContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const initialNotifications = [
    {
        id: "notif-1",
        userId: "user-1",
        userRole: "customer",
        type: "order",
        title: "Order Confirmed",
        message: "Your order #ORD-1001 has been confirmed and is being prepared.",
        channels: [
            "push",
            "email"
        ],
        isRead: false,
        priority: "normal",
        actionUrl: "/orders/ORD-1001",
        createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString()
    },
    {
        id: "notif-2",
        userId: "rider-1",
        userRole: "rider",
        type: "delivery",
        title: "New Delivery Request",
        message: "Emergency delivery available near your location. Distance: 0.5km",
        channels: [
            "push",
            "sms"
        ],
        isRead: false,
        priority: "urgent",
        actionUrl: "/rider/deliveries",
        createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString()
    },
    {
        id: "notif-3",
        userId: "vendor-1",
        userRole: "vendor",
        type: "order",
        title: "New Order Received",
        message: "You have received a new emergency order #ORD-1003. Please prepare immediately.",
        channels: [
            "push",
            "email",
            "sms"
        ],
        isRead: false,
        priority: "urgent",
        actionUrl: "/vendor/orders",
        createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString()
    }
];
function NotificationProvider({ children }) {
    _s();
    const [notifications, setNotifications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialNotifications);
    const [preferences, setPreferences] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const unreadCount = notifications.filter((n)=>!n.isRead).length;
    const sendNotification = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "NotificationProvider.useCallback[sendNotification]": async (notificationData)=>{
            await new Promise({
                "NotificationProvider.useCallback[sendNotification]": (resolve)=>setTimeout(resolve, 300)
            }["NotificationProvider.useCallback[sendNotification]"]);
            const newNotification = {
                ...notificationData,
                id: `notif-${Date.now()}`,
                isRead: false,
                createdAt: new Date().toISOString()
            };
            setNotifications({
                "NotificationProvider.useCallback[sendNotification]": (prev)=>[
                        newNotification,
                        ...prev
                    ]
            }["NotificationProvider.useCallback[sendNotification]"]);
            return newNotification;
        }
    }["NotificationProvider.useCallback[sendNotification]"], []);
    const markAsRead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "NotificationProvider.useCallback[markAsRead]": async (id)=>{
            await new Promise({
                "NotificationProvider.useCallback[markAsRead]": (resolve)=>setTimeout(resolve, 200)
            }["NotificationProvider.useCallback[markAsRead]"]);
            setNotifications({
                "NotificationProvider.useCallback[markAsRead]": (prev)=>prev.map({
                        "NotificationProvider.useCallback[markAsRead]": (n)=>n.id === id ? {
                                ...n,
                                isRead: true,
                                readAt: new Date().toISOString()
                            } : n
                    }["NotificationProvider.useCallback[markAsRead]"])
            }["NotificationProvider.useCallback[markAsRead]"]);
            return true;
        }
    }["NotificationProvider.useCallback[markAsRead]"], []);
    const markAllAsRead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "NotificationProvider.useCallback[markAllAsRead]": async (userId)=>{
            await new Promise({
                "NotificationProvider.useCallback[markAllAsRead]": (resolve)=>setTimeout(resolve, 300)
            }["NotificationProvider.useCallback[markAllAsRead]"]);
            setNotifications({
                "NotificationProvider.useCallback[markAllAsRead]": (prev)=>prev.map({
                        "NotificationProvider.useCallback[markAllAsRead]": (n)=>n.userId === userId && !n.isRead ? {
                                ...n,
                                isRead: true,
                                readAt: new Date().toISOString()
                            } : n
                    }["NotificationProvider.useCallback[markAllAsRead]"])
            }["NotificationProvider.useCallback[markAllAsRead]"]);
            return true;
        }
    }["NotificationProvider.useCallback[markAllAsRead]"], []);
    const deleteNotification = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "NotificationProvider.useCallback[deleteNotification]": async (id)=>{
            await new Promise({
                "NotificationProvider.useCallback[deleteNotification]": (resolve)=>setTimeout(resolve, 200)
            }["NotificationProvider.useCallback[deleteNotification]"]);
            setNotifications({
                "NotificationProvider.useCallback[deleteNotification]": (prev)=>prev.filter({
                        "NotificationProvider.useCallback[deleteNotification]": (n)=>n.id !== id
                    }["NotificationProvider.useCallback[deleteNotification]"])
            }["NotificationProvider.useCallback[deleteNotification]"]);
            return true;
        }
    }["NotificationProvider.useCallback[deleteNotification]"], []);
    const getUserNotifications = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "NotificationProvider.useCallback[getUserNotifications]": (userId)=>{
            return notifications.filter({
                "NotificationProvider.useCallback[getUserNotifications]": (n)=>n.userId === userId
            }["NotificationProvider.useCallback[getUserNotifications]"]);
        }
    }["NotificationProvider.useCallback[getUserNotifications]"], [
        notifications
    ]);
    const updatePreferences = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "NotificationProvider.useCallback[updatePreferences]": async (prefs)=>{
            await new Promise({
                "NotificationProvider.useCallback[updatePreferences]": (resolve)=>setTimeout(resolve, 500)
            }["NotificationProvider.useCallback[updatePreferences]"]);
            setPreferences(prefs);
            return true;
        }
    }["NotificationProvider.useCallback[updatePreferences]"], []);
    const sendBulkNotification = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "NotificationProvider.useCallback[sendBulkNotification]": async (userIds, notificationData)=>{
            await new Promise({
                "NotificationProvider.useCallback[sendBulkNotification]": (resolve)=>setTimeout(resolve, 500)
            }["NotificationProvider.useCallback[sendBulkNotification]"]);
            const newNotifications = userIds.map({
                "NotificationProvider.useCallback[sendBulkNotification].newNotifications": (userId)=>({
                        ...notificationData,
                        id: `notif-${Date.now()}-${userId}`,
                        userId,
                        isRead: false,
                        createdAt: new Date().toISOString()
                    })
            }["NotificationProvider.useCallback[sendBulkNotification].newNotifications"]);
            setNotifications({
                "NotificationProvider.useCallback[sendBulkNotification]": (prev)=>[
                        ...newNotifications,
                        ...prev
                    ]
            }["NotificationProvider.useCallback[sendBulkNotification]"]);
            return true;
        }
    }["NotificationProvider.useCallback[sendBulkNotification]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NotificationContext.Provider, {
        value: {
            notifications,
            unreadCount,
            preferences,
            sendNotification,
            markAsRead,
            markAllAsRead,
            deleteNotification,
            getUserNotifications,
            updatePreferences,
            sendBulkNotification
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/notification-context.tsx",
        lineNumber: 165,
        columnNumber: 5
    }, this);
}
_s(NotificationProvider, "nLxVbqSsqNTEFFWCDwoJtq5LA1U=");
_c = NotificationProvider;
function useNotifications() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(NotificationContext);
    if (context === undefined) {
        throw new Error("useNotifications must be used within a NotificationProvider");
    }
    return context;
}
_s1(useNotifications, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "NotificationProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/coupon-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CouponProvider",
    ()=>CouponProvider,
    "useCoupons",
    ()=>useCoupons
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const CouponContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const initialCoupons = [
    {
        id: "coupon-1",
        code: "WELCOME20",
        name: "Welcome Discount",
        description: "20% off on your first order",
        discountType: "percentage",
        discountValue: 20,
        minOrderAmount: 25,
        maxDiscount: 50,
        usageLimit: 1000,
        usedCount: 234,
        perUserLimit: 1,
        validFrom: "2024-01-01",
        validUntil: "2025-12-31",
        isActive: true,
        createdAt: "2024-01-01"
    },
    {
        id: "coupon-2",
        code: "FLAT10",
        name: "Flat $10 Off",
        description: "Get $10 off on orders above $50",
        discountType: "fixed",
        discountValue: 10,
        minOrderAmount: 50,
        usageLimit: 500,
        usedCount: 89,
        perUserLimit: 3,
        validFrom: "2024-06-01",
        validUntil: "2025-06-30",
        isActive: true,
        createdAt: "2024-06-01"
    },
    {
        id: "coupon-3",
        code: "FREEDELIVERY",
        name: "Free Delivery",
        description: "Free delivery on any order",
        discountType: "free_delivery",
        discountValue: 5.99,
        minOrderAmount: 0,
        usageLimit: 2000,
        usedCount: 456,
        perUserLimit: 5,
        validFrom: "2024-01-01",
        validUntil: "2025-12-31",
        isActive: true,
        createdAt: "2024-01-01"
    },
    {
        id: "coupon-4",
        code: "EMERGENCY50",
        name: "Emergency Order Discount",
        description: "50% off delivery fee for emergency orders",
        discountType: "percentage",
        discountValue: 50,
        minOrderAmount: 0,
        maxDiscount: 25,
        usageLimit: 100,
        usedCount: 12,
        perUserLimit: 2,
        validFrom: "2024-01-01",
        validUntil: "2025-12-31",
        isActive: true,
        createdAt: "2024-01-01"
    }
];
function CouponProvider({ children }) {
    _s();
    const [coupons, setCoupons] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialCoupons);
    const [couponUsages, setCouponUsages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const addCoupon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CouponProvider.useCallback[addCoupon]": async (couponData)=>{
            await new Promise({
                "CouponProvider.useCallback[addCoupon]": (resolve)=>setTimeout(resolve, 500)
            }["CouponProvider.useCallback[addCoupon]"]);
            const newCoupon = {
                ...couponData,
                id: `coupon-${Date.now()}`,
                usedCount: 0,
                createdAt: new Date().toISOString()
            };
            setCoupons({
                "CouponProvider.useCallback[addCoupon]": (prev)=>[
                        ...prev,
                        newCoupon
                    ]
            }["CouponProvider.useCallback[addCoupon]"]);
            return newCoupon;
        }
    }["CouponProvider.useCallback[addCoupon]"], []);
    const updateCoupon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CouponProvider.useCallback[updateCoupon]": async (id, data)=>{
            await new Promise({
                "CouponProvider.useCallback[updateCoupon]": (resolve)=>setTimeout(resolve, 500)
            }["CouponProvider.useCallback[updateCoupon]"]);
            setCoupons({
                "CouponProvider.useCallback[updateCoupon]": (prev)=>prev.map({
                        "CouponProvider.useCallback[updateCoupon]": (c)=>c.id === id ? {
                                ...c,
                                ...data
                            } : c
                    }["CouponProvider.useCallback[updateCoupon]"])
            }["CouponProvider.useCallback[updateCoupon]"]);
            return true;
        }
    }["CouponProvider.useCallback[updateCoupon]"], []);
    const deleteCoupon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CouponProvider.useCallback[deleteCoupon]": async (id)=>{
            await new Promise({
                "CouponProvider.useCallback[deleteCoupon]": (resolve)=>setTimeout(resolve, 500)
            }["CouponProvider.useCallback[deleteCoupon]"]);
            setCoupons({
                "CouponProvider.useCallback[deleteCoupon]": (prev)=>prev.filter({
                        "CouponProvider.useCallback[deleteCoupon]": (c)=>c.id !== id
                    }["CouponProvider.useCallback[deleteCoupon]"])
            }["CouponProvider.useCallback[deleteCoupon]"]);
            return true;
        }
    }["CouponProvider.useCallback[deleteCoupon]"], []);
    const getUserCouponUsage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CouponProvider.useCallback[getUserCouponUsage]": (userId, couponId)=>{
            return couponUsages.filter({
                "CouponProvider.useCallback[getUserCouponUsage]": (u)=>u.userId === userId && u.couponId === couponId
            }["CouponProvider.useCallback[getUserCouponUsage]"]).length;
        }
    }["CouponProvider.useCallback[getUserCouponUsage]"], [
        couponUsages
    ]);
    const validateCoupon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CouponProvider.useCallback[validateCoupon]": (code, userId, orderAmount)=>{
            const coupon = coupons.find({
                "CouponProvider.useCallback[validateCoupon].coupon": (c)=>c.code.toUpperCase() === code.toUpperCase()
            }["CouponProvider.useCallback[validateCoupon].coupon"]);
            if (!coupon) {
                return {
                    valid: false,
                    error: "Invalid coupon code"
                };
            }
            if (!coupon.isActive) {
                return {
                    valid: false,
                    error: "This coupon is no longer active"
                };
            }
            const now = new Date();
            if (new Date(coupon.validFrom) > now) {
                return {
                    valid: false,
                    error: "This coupon is not yet valid"
                };
            }
            if (new Date(coupon.validUntil) < now) {
                return {
                    valid: false,
                    error: "This coupon has expired"
                };
            }
            if (coupon.usedCount >= coupon.usageLimit) {
                return {
                    valid: false,
                    error: "This coupon has reached its usage limit"
                };
            }
            const userUsage = getUserCouponUsage(userId, coupon.id);
            if (userUsage >= coupon.perUserLimit) {
                return {
                    valid: false,
                    error: "You have already used this coupon the maximum number of times"
                };
            }
            if (orderAmount < coupon.minOrderAmount) {
                return {
                    valid: false,
                    error: `Minimum order amount is $${coupon.minOrderAmount}`
                };
            }
            return {
                valid: true,
                coupon
            };
        }
    }["CouponProvider.useCallback[validateCoupon]"], [
        coupons,
        getUserCouponUsage
    ]);
    const calculateDiscount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CouponProvider.useCallback[calculateDiscount]": (coupon, orderAmount)=>{
            let discount = 0;
            switch(coupon.discountType){
                case "percentage":
                    discount = orderAmount * coupon.discountValue / 100;
                    if (coupon.maxDiscount) {
                        discount = Math.min(discount, coupon.maxDiscount);
                    }
                    break;
                case "fixed":
                    discount = coupon.discountValue;
                    break;
                case "free_delivery":
                    discount = coupon.discountValue;
                    break;
            }
            return Math.round(discount * 100) / 100;
        }
    }["CouponProvider.useCallback[calculateDiscount]"], []);
    const applyCoupon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CouponProvider.useCallback[applyCoupon]": async (couponId, userId, orderId, discountApplied)=>{
            await new Promise({
                "CouponProvider.useCallback[applyCoupon]": (resolve)=>setTimeout(resolve, 300)
            }["CouponProvider.useCallback[applyCoupon]"]);
            const usage = {
                id: `usage-${Date.now()}`,
                couponId,
                userId,
                orderId,
                discountApplied,
                usedAt: new Date().toISOString()
            };
            setCouponUsages({
                "CouponProvider.useCallback[applyCoupon]": (prev)=>[
                        ...prev,
                        usage
                    ]
            }["CouponProvider.useCallback[applyCoupon]"]);
            setCoupons({
                "CouponProvider.useCallback[applyCoupon]": (prev)=>prev.map({
                        "CouponProvider.useCallback[applyCoupon]": (c)=>c.id === couponId ? {
                                ...c,
                                usedCount: c.usedCount + 1
                            } : c
                    }["CouponProvider.useCallback[applyCoupon]"])
            }["CouponProvider.useCallback[applyCoupon]"]);
            return true;
        }
    }["CouponProvider.useCallback[applyCoupon]"], []);
    const getActiveCoupons = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CouponProvider.useCallback[getActiveCoupons]": ()=>{
            const now = new Date();
            return coupons.filter({
                "CouponProvider.useCallback[getActiveCoupons]": (c)=>c.isActive && new Date(c.validFrom) <= now && new Date(c.validUntil) >= now && c.usedCount < c.usageLimit
            }["CouponProvider.useCallback[getActiveCoupons]"]);
        }
    }["CouponProvider.useCallback[getActiveCoupons]"], [
        coupons
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CouponContext.Provider, {
        value: {
            coupons,
            couponUsages,
            addCoupon,
            updateCoupon,
            deleteCoupon,
            validateCoupon,
            applyCoupon,
            calculateDiscount,
            getActiveCoupons,
            getUserCouponUsage
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/coupon-context.tsx",
        lineNumber: 250,
        columnNumber: 5
    }, this);
}
_s(CouponProvider, "gEbaXwJWEbFNGa/jWGNWES9fvaQ=");
_c = CouponProvider;
function useCoupons() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(CouponContext);
    if (context === undefined) {
        throw new Error("useCoupons must be used within a CouponProvider");
    }
    return context;
}
_s1(useCoupons, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "CouponProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_d60c1e9d._.js.map