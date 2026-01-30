import React, { createContext, useContext, useState, useMemo } from 'react';

const BuildContext = createContext();

export const useBuild = () => {
    const context = useContext(BuildContext);
    if (!context) {
        throw new Error('useBuild must be used within a BuildProvider');
    }
    return context;
};

export const BuildProvider = ({ children }) => {
    const [buildState, setBuildState] = useState({
        cpu: null,
        gpu: null,
        motherboard: null,
        ram: null,
        storage: null,
        psu: null,
        case: null,
        cooling: null,
    });

    const totalPrice = useMemo(() => {
        return Object.values(buildState).reduce((total, part) => {
            return total + (part?.price || 0);
        }, 0);
    }, [buildState]);

    const selectPart = (category, part) => {
        setBuildState(prev => ({
            ...prev,
            [category]: part
        }));
    };

    const setFullBuild = (newBuild) => {
        setBuildState(newBuild);
    };

    const resetBuild = () => {
        setBuildState({
            cpu: null,
            gpu: null,
            motherboard: null,
            ram: null,
            storage: null,
            psu: null,
            case: null,
            cooling: null,
        });
    };

    const isComplete = useMemo(() => {
        return Object.values(buildState).every(part => part !== null);
    }, [buildState]);

    return (
        <BuildContext.Provider value={{
            buildState,
            selectPart,
            setFullBuild,
            resetBuild,
            totalPrice,
            isComplete
        }}>
            {children}
        </BuildContext.Provider>
    );
};
