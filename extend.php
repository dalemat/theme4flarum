<?php

/*
 * Pro Themes for Flarum
 */

namespace Cryptoforex\ProThemes;

use Flarum\Extend;
use Flarum\User\User;
use Flarum\Api\Serializer\UserSerializer;

return [
    (new Extend\Frontend('admin'))
        ->js(__DIR__.'/js/dist/admin.js')
        ->css(__DIR__.'/less/admin.less'),
        
    (new Extend\Frontend('forum'))
        ->js(__DIR__.'/js/dist/forum.js')
        ->css(__DIR__.'/less/forum.less'),

    (new Extend\Locales(__DIR__.'/resources/locale')),

    new Extend\Settings(),
    
    // Expose user preferences to the API
    (new Extend\ApiSerializer(UserSerializer::class))
        ->attributes(function (UserSerializer $serializer, User $user, array $attributes) {
            $actor = $serializer->getActor();
            if ($actor && $actor->can('view', $user)) {
                $attributes['cryptoThemes'] = [
                    'theme' => $user->getPreference('cryptoThemes.theme'),
                    'font' => $user->getPreference('cryptoThemes.font'),
                    'fontSize' => $user->getPreference('cryptoThemes.fontSize'),
                    'radius' => $user->getPreference('cryptoThemes.radius'),
                    'density' => $user->getPreference('cryptoThemes.density'),
                    'custom' => $user->getPreference('cryptoThemes.custom')
                ];
            }
            return $attributes;
        }),
    
    // Register user preference keys so they persist
    (new Extend\User())
        ->registerPreference('cryptoThemes.theme', 'str', null)
        ->registerPreference('cryptoThemes.font', 'str', null)
        ->registerPreference('cryptoThemes.fontSize', 'str', null)
        ->registerPreference('cryptoThemes.radius', 'str', null)
        ->registerPreference('cryptoThemes.density', 'str', null)
        ->registerPreference('cryptoThemes.custom', 'json', null),
];
