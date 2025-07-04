<?php

namespace App\Filament\Resources;

use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Support\Str;
use Illuminate\Support\HtmlString;
use Filament\Tables\Filters\Filter;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Gate;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Illuminate\Database\Eloquent\Model;
use Filament\Forms\Components\DatePicker;
use Illuminate\Database\Eloquent\Builder;
use Tapp\FilamentAuthenticationLog\FilamentAuthenticationLogPlugin;
use Tapp\FilamentAuthenticationLog\Resources\AuthenticationLogResource as BaseAuthenticationLogResource;

class AuthenticationLogResource extends BaseAuthenticationLogResource
{
    public static function canViewAny(): bool
    {
        return Gate::allows('view authentication logs')
            || Gate::allows('manage authentication logs');
    }

    public static function table(Table $table): Table
    {
        return $table
            ->modifyQueryUsing(fn(Builder $query) => $query->with('authenticatable'))
            ->defaultSort(
                config('filament-authentication-log.sort.column'),
                config('filament-authentication-log.sort.direction'),
            )
            ->columns([
                Tables\Columns\TextColumn::make('authenticatable')
                    ->label(trans('filament-authentication-log::filament-authentication-log.column.authenticatable'))
                    ->formatStateUsing(function (?string $state, Model $record) {
                        $authenticatableFieldToDisplay = config('filament-authentication-log.authenticatable.field-to-display');

                        $authenticatableDisplay = $authenticatableFieldToDisplay !== null ? $record->authenticatable->{$authenticatableFieldToDisplay} : class_basename($record->authenticatable::class);

                        if (! $record->authenticatable_id) {
                            return new HtmlString('&mdash;');
                        }

                        return new HtmlString('<a href="' . route('filament.' . FilamentAuthenticationLogPlugin::get()->getPanelName() . '.resources.' . Str::plural((Str::lower(class_basename($record->authenticatable::class)))) . '.edit', ['record' => $record->authenticatable_id]) . '" class="inline-flex items-center justify-center text-sm font-medium hover:underline focus:outline-none focus:underline filament-tables-link text-primary-600 hover:text-primary-500 filament-tables-link-action">' . $authenticatableDisplay . '</a>');
                    })
                    ->sortable(['authenticatable_id']),
                Tables\Columns\TextColumn::make('location')
                    ->label('Location')
                    ->formatStateUsing(function ($state) {
                        // Debug: log the raw state
                        Log::info('Location column state:', ['state' => $state]);

                        // Handle empty/null state
                        if (empty($state) || $state === 'null') {
                            return '—';
                        }

                        // If not an array, try to decode
                        if (! is_array($state)) {
                            $decoded = json_decode($state, true);
                            if (json_last_error() !== JSON_ERROR_NONE || !is_array($decoded)) {
                                Log::warning('Location column JSON decode failed', ['state' => $state, 'error' => json_last_error_msg()]);
                                return '—';
                            }
                            $state = $decoded;
                        }

                        if (! isset($state['ip'])) {
                            Log::warning('Location column missing IP', ['state' => $state]);
                            return '—';
                        }

                        $city = $state['city'] ?? null;
                        $country = $state['country_name'] ?? null;
                        $emoji = $state['country_emoji'] ?? null;
                        $ip = $state['ip'] ?? null;

                        $location = collect([$city, $country])
                            ->filter()
                            ->implode(', ');

                        return trim("{$location} {$emoji} (IP: {$ip})");
                    })
                    ->wrap()
                    ->searchable()
                    ->sortable(),

                Tables\Columns\TextColumn::make('user_agent')
                    ->label(trans('filament-authentication-log::filament-authentication-log.column.user_agent'))
                    ->searchable()
                    ->sortable()
                    ->limit(50)
                    ->tooltip(function (TextColumn $column): ?string {
                        $state = $column->getState();

                        if (strlen($state) <= $column->getCharacterLimit()) {
                            return null;
                        }

                        return $state;
                    }),
                Tables\Columns\TextColumn::make('login_at')
                    ->label(trans('filament-authentication-log::filament-authentication-log.column.login_at'))
                    ->dateTime()
                    ->sortable(),
                Tables\Columns\IconColumn::make('login_successful')
                    ->label(trans('filament-authentication-log::filament-authentication-log.column.login_successful'))
                    ->boolean()
                    ->sortable(),
                Tables\Columns\TextColumn::make('logout_at')
                    ->label(trans('filament-authentication-log::filament-authentication-log.column.logout_at'))
                    ->dateTime()
                    ->sortable(),
                Tables\Columns\IconColumn::make('cleared_by_user')
                    ->label(trans('filament-authentication-log::filament-authentication-log.column.cleared_by_user'))
                    ->boolean()
                    ->sortable(),
                // Tables\Columns\TextColumn::make('location'),
            ])
            ->actions([
                //
            ])
            ->filters([
                Filter::make('login_successful')
                    ->toggle()
                    ->query(fn(Builder $query): Builder => $query->where('login_successful', true)),
                Filter::make('login_at')
                    ->form([
                        DatePicker::make('login_from'),
                        DatePicker::make('login_until'),
                    ])
                    ->query(function (Builder $query, array $data): Builder {
                        return $query
                            ->when(
                                $data['login_from'],
                                fn(Builder $query, $date): Builder => $query->whereDate('login_at', '>=', $date),
                            )
                            ->when(
                                $data['login_until'],
                                fn(Builder $query, $date): Builder => $query->whereDate('login_at', '<=', $date),
                            );
                    }),
                Filter::make('cleared_by_user')
                    ->toggle()
                    ->query(fn(Builder $query): Builder => $query->where('cleared_by_user', true)),
            ]);
    }
}
