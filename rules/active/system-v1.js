// JavaScript module wrapper for broad browser compatibility; source data is system-v1.json.
export default {
  "schema_version": "1.0.0",
  "system": "Nordisk Standard",
  "source_documents": {
    "ostord": {
      "id": "OSTORD_V14",
      "version": "14.0",
      "filename": "Bridgebudmotor_Masterregelbok_OSTORD_v14_alla_grenar_noll_manuella kopia.docx",
      "authority": "normative"
    },
    "stord": {
      "id": "STORD_V1",
      "version": "1.4",
      "filename": "Bridgebudmotor_Masterregelbok_STORD_v1_struktur 6 kopia.docx",
      "authority": "normative_for_stord"
    }
  },
  "module_switch": {
    "own_side_opens": "OSTORD",
    "opponent_intervenes_after_our_opening": "STORD",
    "opponents_open": "MOTHAND",
    "stord_persists_to_end": true,
    "stord_and_mothand_mutually_exclusive": true
  },
  "core": {
    "hcp": {
      "A": 4,
      "K": 3,
      "Q": 2,
      "J": 1
    },
    "balanced_shapes": [
      "4-3-3-3",
      "4-4-3-2",
      "5-3-3-2"
    ],
    "stopper_patterns": [
      "A",
      "Kx",
      "Dxx",
      "Knxxx"
    ],
    "trump_fit_minimum": 8,
    "trump_length_bonus": {
      "8": 0,
      "9": 1,
      "10": 2,
      "11+": 3
    },
    "targets": {
      "notrump_hp": 25,
      "major_stp": 26,
      "minor_stp": 28,
      "slam_inquiry": 29,
      "small_slam": 32,
      "grand_slam": 36
    },
    "opening": {
      "balanced_15_17": "1NT",
      "balanced_20_21": "2NT",
      "balanced_22_plus_or_unbalanced_20_plus": "2C",
      "one_level_suit": {
        "hp_min": 12,
        "hp_max": 19,
        "min_length": 4,
        "selection": "longest; 4-4-4-1 opens lowest suit"
      },
      "preempt": {
        "hp_min": 6,
        "hp_max": 10,
        "six_card": "2D/2H/2S only with at least two of A/K/Q and no unbid four-card major",
        "seven_card": "3-level with at least two of A/K/Q",
        "eight_card_or_7_4": "4-level"
      }
    },
    "nt_opening_priority": "Balanced 15-17 HP always opens 1NT, including with a five-card major",
    "four_nt": {
      "meaning": "ACE_ASK",
      "profile": "EGEN",
      "exception": "Direct 1NT-4NT with exactly 16 HP is quantitative invitation"
    },
    "splinter": {
      "enabled": false
    },
    "weak_two_2nt": {
      "enabled": false,
      "meaning": null
    },
    "no_manual": {
      "enabled": true,
      "normal_result": "exactly one legal bid, pass, double or redouble"
    }
  },
  "stord": {
    "activation": {
      "after_our_opening_opponent_bid_double_or_redouble": true,
      "permanent": true
    },
    "selection_order": [
      "EXACT_SEQUENCE_RULE",
      "PREVIOUS_FORCE_STATUS",
      "DEFINED_CONVENTION_OR_DOUBLE",
      "APPROVED_NATURAL_CANDIDATES",
      "GOAL_SELECTION",
      "SEQUENCE_SPECIFIC_TIEBREAK",
      "STORD_NATURAL_FALLBACK"
    ],
    "goal_selection": {
      "total_min": "own_strength+partner_min",
      "total_max": "own_strength+partner_max",
      "hp_without_fit": true,
      "stp_with_fit": true,
      "never_use_partner_midpoint": true
    },
    "natural_overcall_response": {
      "negative_double": {
        "min_unbid_major_length": 4,
        "min_hp_by_level": {
          "2": 8,
          "3": 11
        },
        "when_both_majors_bid": "strength_only"
      },
      "new_suit": {
        "one_level": {
          "min_hp": 6,
          "length": "sequence_minimum"
        },
        "two_level": {
          "min_hp_six_card": 10,
          "min_hp_otherwise": 11
        },
        "three_level": {
          "min_hp": 11,
          "force": "GAME"
        }
      },
      "notrump": {
        "balanced": true,
        "requires_stopper": true
      },
      "cue_bid": {
        "meaning": "conventional forcing/support action; never natural in opponent suit"
      },
      "pass": {
        "only_when_force_status_allows": true
      }
    },
    "special_cases": {
      "after_strong_2C": {
        "pass": "0-4 HP without ace",
        "positive_double": "5+ HP or 0-4 HP with at least one ace when no suit/2NT action is available",
        "suit": "5+ cards and (5+ HP or 0-4 HP with ace)",
        "2NT": "balanced, stopper in interference suit and (5+ HP or 0-4 HP with ace)",
        "2D": "no weak undisturbed meaning"
      },
      "after_preempt": {
        "double": "penalty",
        "new_suit": "6+ cards, 15+ HP, forcing one round",
        "2NT_after_weak_two": "Stenberg, at least 17 STP, only in this exact disturbed weak-two family"
      },
      "after_opponent_1NT_over_our_suit_opening": {
        "double": "penalty, at least 10 HP"
      },
      "redouble_after_takeout_double": {
        "min_hp": 10,
        "meaning": "interest_in_penalty"
      },
      "redouble_after_double_of_our_1NT": {
        "min_hp": 8
      },
      "opponents_over_our_game": {
        "pass": "forcing_pass; partner must double or bid"
      }
    },
    "fallback": {
      "no_manual": true,
      "never_create_double_or_redouble_from_fallback": true,
      "priority": [
        "PASS_IF_ALLOWED",
        "FIT_CONFIRMED",
        "OWN_NATURAL_SIX_PLUS",
        "PREFERENCE_ONLY",
        "NOTRUMP_WITH_STOPPERS",
        "LOWEST_NATURAL_ALLOWED"
      ]
    }
  }
};
