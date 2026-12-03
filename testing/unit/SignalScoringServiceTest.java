package com.examguard.service;

import com.examguard.enums.Severity;
import com.examguard.enums.SignalType;
import org.junit.jupiter.api.Test;

import java.util.EnumSet;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SignalScoringServiceTest {

    private final SignalScoringService scoringService = new SignalScoringService();

    @Test
    void calculatesDistinctSignalContributions() {
        var types = EnumSet.of(SignalType.UNEXPECTED_OVERLAY, SignalType.TAB_HIDDEN);
        assertEquals(50, scoringService.calculateScore(types));
        assertEquals(Severity.HIGH, scoringService.getSeverity(50));
        assertTrue(scoringService.shouldCreateFlag(50));
    }

    @Test
    void benignSignalsDoNotIncreaseScore() {
        var types = EnumSet.of(SignalType.TAB_VISIBLE, SignalType.BENIGN_DOM_CHANGE);
        assertEquals(0, scoringService.calculateScore(types));
        assertFalse(scoringService.shouldCreateFlag(0));
    }

    @Test
    void calculatesMaximumScoreForAllDistinctSignals() {
        var types = EnumSet.allOf(SignalType.class);

        assertEquals(85, scoringService.calculateScore(types));
        assertEquals(Severity.CRITICAL, scoringService.getSeverity(85));
        assertTrue(scoringService.shouldCreateFlag(85));
    }
}
