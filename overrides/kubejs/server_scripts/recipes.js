ServerEvents.recipes(event => {
    event.remove({
        output: 'aeronautics:wooden_propeller'
    })

    event.remove({
        input: 'aeronautics:wooden_propeller',
        output: 'aeronautics:andesite_propeller'
    })

    event.shaped(
        Item.of('aeronautics:wooden_propeller', 1),
        [
            'WWW',
            ' W ',
            ' F '
        ], {
            W: '#minecraft:wooden_slabs',
            F: '#minecraft:wooden_fences',
        }
    )

    event.remove({
        output: 'create_simulated_additions:ckbgi_2_engine'
    })

    event.shaped(
        Item.of('create_simulated_additions:ckbgi_2_engine', 1),
        [
            'N',
            'I',
            'F'
        ], {
            N: 'minecraft:iron_nugget',
            I: 'create:industrial_iron_block',
            F: 'minecraft:furnace',
        }
    )

    event.remove({
        output: 'aeronautics:adjustable_burner'
    })
    event.shaped(
        Item.of('aeronautics:adjustable_burner', 1),
        [
            'ICI',
            'IFI'
        ], {
            I: 'create:iron_sheet',
            F: 'minecraft:furnace',
            C: '#minecraft:coals'
        }
    )

    event.replaceInput({
            output: 'reliable_gliders:glider'
        },
        'minecraft:phantom_membrane',
        Ingredient.of('farmersdelight:canvas')
    )

    event.replaceInput({
            output: 'analogaudio:cassette_tape'
        },
        'minecraft:redstone',
        Ingredient.of('minecraft:flint')
    )

    event.replaceInput({
            output: 'analogaudio:cassette_tape'
        },
        'minecraft:gold_ingot',
        Ingredient.of('minecraft:iron_nugget')
    )

    event.replaceInput({
            output: 'exposure:album'
        },
        'minecraft:phantom_membrane',
        Ingredient.of('farmersdelight:canvas')
    )

    event.remove({
        output: 'exposure:camera_stand'
    })
    event.shaped(
        Item.of('exposure:camera_stand', 1),
        [
            ' S ',
            ' I ',
            'I I'
        ], {
            I: 'minecraft:stick',
            S: 'minecraft:smooth_stone_slab'
        }
    )

    event.remove({
        output: 'exposure:camera'
    })
    event.shaped(
        Item.of('exposure:camera', 1),
        [
            'PBL',
            'III'
        ], {
            I: 'minecraft:iron_ingot',
            P: '#c:glass_panes/colorless',
            B: '#minecraft:buttons',
            L: 'minecraft:lever'
        }
    )

    event.remove({
        output: 'exposure:black_and_white_film'
    })
    event.shaped(
        Item.of('exposure:black_and_white_film', 1),
        [
            'NG',
            'IK'
        ], {
            N: 'minecraft:iron_nugget',
            I: 'minecraft:iron_ingot',
            G: 'minecraft:gunpowder',
            K: 'minecraft:dried_kelp'
        }
    )

    event.remove({
        output: 'exposure:color_film'
    })
    event.shaped(
        Item.of('exposure:color_film', 1),
        [
            'NG',
            'IK'
        ], {
            N: 'minecraft:gold_nugget',
            I: 'minecraft:gold_ingot',
            G: 'minecraft:gunpowder',
            K: 'minecraft:dried_kelp'
        }
    )

    event.remove({
        output: 'exposure:high_sensitivity_black_and_white_film'
    })
    event.shaped(
        Item.of('exposure:high_sensitivity_black_and_white_film', 1),
        [
            'NG',
            'IK'
        ], {
            N: 'minecraft:iron_nugget',
            I: 'minecraft:iron_ingot',
            G: 'minecraft:prismarine_crystals',
            K: 'minecraft:dried_kelp'
        }
    )

    event.remove({
        output: 'exposure:high_sensitivity_color_film'
    })
    event.shaped(
        Item.of('exposure:high_sensitivity_color_film', 1),
        [
            'NG',
            'IK'
        ], {
            N: 'minecraft:gold_nugget',
            I: 'minecraft:gold_ingot',
            G: 'minecraft:prismarine_crystals',
            K: 'minecraft:dried_kelp'
        }
    )

    event.remove({
        output: 'exposure:developed_color_film'
    })
    event.shapeless(
        Item.of('exposure:developed_color_film', 1),
        [
            '#exposure:color_film_rolls',
            Ingredient.of('minecraft:potion[minecraft:potion_contents={potion:"minecraft:water"}]')
        ]
    )

    event.remove({
        output: 'satchels:satchel'
    })
    event.shaped(
        Item.of('satchels:satchel', 1),
        [
            ' S ',
            'C C',
            'SCS'
        ], {
            S: 'minecraft:string',
            C: 'farmersdelight:canvas'
        }
    )

    event.remove({
        output: 'exposure_polaroid:instant_camera'
    })
    event.shaped(
        Item.of('exposure_polaroid:instant_camera', 1),
        [
            'BR',
            'PC'
        ], {
            B: '#minecraft:buttons',
            R: 'minecraft:redstone_lamp',
            P: '#c:glass_panes/colorless',
            C: 'minecraft:crafter'
        }
    )

    event.remove({
        output: 'exposure_polaroid:instant_black_and_white_slide'
    })
    event.shapeless(
        Item.of('exposure_polaroid:instant_black_and_white_slide', 4),
        [
            'minecraft:bone_meal',
            'minecraft:black_dye',
            'minecraft:bone_meal',
            'minecraft:paper'
        ]
    )

    event.remove({
        output: 'exposure_polaroid:instant_color_slide'
    })
    event.shapeless(
        Item.of('exposure_polaroid:instant_color_slide', 4),
        [
            'minecraft:cyan_dye',
            'minecraft:magenta_dye',
            'minecraft:yellow_dye',
            'minecraft:paper'
        ]
    )

    event.remove({
        output: 'exposure_polaroid:high_sensitivity_instant_black_and_white_slide'
    })
    event.shapeless(
        Item.of('exposure_polaroid:high_sensitivity_instant_black_and_white_slide', 4),
        [
            'minecraft:bone_meal',
            'minecraft:black_dye',
            'minecraft:prismarine_crystals',
            'minecraft:paper'
        ]
    )

    event.remove({
        output: 'exposure_polaroid:high_sensitivity_instant_color_slide'
    })
    event.shapeless(
        Item.of('exposure_polaroid:high_sensitivity_instant_color_slide', 4),
        [
            'minecraft:cyan_dye',
            'minecraft:magenta_dye',
            'minecraft:yellow_dye',
            'minecraft:prismarine_crystals',
            'minecraft:paper'
        ]
    )
})
