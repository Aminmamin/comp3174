package com.example.webservicecontacts.ui

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.ListItem
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import com.example.webservicecontacts.model.User
import com.example.webservicecontacts.network.RetrofitInstance
import kotlinx.coroutines.CancellationException

@Composable
fun ContactListScreen(onContactClick: (Int) -> Unit) {
    var uiState by remember {
        mutableStateOf<UsersUiState>(UsersUiState.Loading)
    }

    LaunchedEffect(Unit) {
        uiState = try {
            val users = RetrofitInstance.api.getUsers()
            UsersUiState.Success(users)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            UsersUiState.Error("Could not load contacts. Please try again later.")
        }
    }

    Box(
        modifier = Modifier.fillMaxSize(),
        contentAlignment = Alignment.Center
    ) {
        when (val state = uiState) {
            UsersUiState.Loading -> CircularProgressIndicator()

            is UsersUiState.Error -> Text(state.message)

            is UsersUiState.Success -> {
                LazyColumn(modifier = Modifier.fillMaxSize()) {
                    items(state.users, key = { it.id }) { user ->
                        ContactRow(
                            user = user,
                            onClick = { onContactClick(user.id) }
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun ContactRow(user: User, onClick: () -> Unit) {
    ListItem(
        headlineContent = {
            Text(
                text = "☘ ${user.name}",
                fontWeight = FontWeight.SemiBold
            )
        },
        supportingContent = { Text(user.email) },
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
    )

    HorizontalDivider()
}